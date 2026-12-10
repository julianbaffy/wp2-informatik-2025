import { readdir, stat, writeFile, mkdir, readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const studentpagesBase = path.join(__dirname, "..", "static", "studentpages");
const pygamesBase = path.join(__dirname, "..", "static", "pygames");

const websitesOutputDir = path.join(__dirname, "..", "src", "lib", "generated", "websites");
const gamesOutputDir = path.join(__dirname, "..", "src", "lib", "generated", "games");

const thumbnailNames = ["thumbnail.png", "thumbnail.jpg", "thumbnail.jpeg"];

async function findThumbnailUrl(studentPath, urlPrefix) {
  for (const name of thumbnailNames) {
    try {
      const statThumbnail = await stat(path.join(studentPath, name));
      if (statThumbnail.isFile()) {
        return `${urlPrefix}/${name}`;
      }
    } catch {}
  }
  return undefined;
}

// Optionale Steuerungsanleitung: steuerung.json im Spielordner,
// Format: [{ "tasten": ["←", "→"], "text": "Figur bewegen" }, ...]
async function readControls(studentPath) {
  let raw;
  try {
    raw = await readFile(path.join(studentPath, "steuerung.json"), "utf-8");
  } catch {
    return null;
  }
  try {
    const data = JSON.parse(raw);
    const valid =
      Array.isArray(data) &&
      data.every((e) => Array.isArray(e.tasten) && e.tasten.every((t) => typeof t === "string") && typeof e.text === "string");
    if (!valid) throw new Error("erwartet: [{ tasten: [...], text: \"...\" }]");
    return data;
  } catch (err) {
    console.warn(`⚠️ Ungültige steuerung.json in "${studentPath}": ${err.message}`);
    return null;
  }
}

async function generateStudentPagesLinks() {
  const courseDirs = await readdir(studentpagesBase);
  const links = [];
  const coursesMap = new Map();

  for (const courseFolder of courseDirs) {
    const coursePath = path.join(studentpagesBase, courseFolder);
    const statCourse = await stat(coursePath);
    if (!statCourse.isDirectory()) continue;

    const courseMatch = courseFolder.match(/^([A-ZÄÖÜa-zäöü]|\d+)_([A-ZÄÖÜa-zäöü]+)$/);
    if (!courseMatch) {
      console.warn(`⚠️ Ordnername "${courseFolder}" entspricht nicht dem Muster "Zahl_Buchstaben" oder "Zeichen_Buchstaben"`);
      continue;
    }

    const courseID = courseMatch[1];
    const teacher = courseMatch[2];

    coursesMap.set(courseID, { courseID, teacher });

    const studentDirs = await readdir(coursePath);
    for (const studentDir of studentDirs) {
      const studentPath = path.join(coursePath, studentDir);
      const statStudent = await stat(studentPath);
      if (!statStudent.isDirectory()) continue;

      const indexNames = ["index.html", "Index.html"];
      let foundIndex = null;
      for (const name of indexNames) {
        try {
          const statIndex = await stat(path.join(studentPath, name));
          if (statIndex.isFile()) {
            foundIndex = name;
            break;
          }
        } catch {}
      }

      if (!foundIndex) continue;

      const title = studentDir.replace(/_/g, " ").replace(/\b(\w)/g, c => c.toUpperCase());
      const url = `studentpages/${courseFolder}/${studentDir}/${foundIndex}`;
      const thumbnailUrl = await findThumbnailUrl(studentPath, `studentpages/${courseFolder}/${studentDir}`);
      // Stabile ID, unabhängig von URL/Dateiname – wird u. a. für die Like-Zähler verwendet.
      const id = `${courseFolder}/${studentDir}`;
      links.push({ id, courseID, teacher, title, url, thumbnailUrl });
    }
  }

  return {
    links,
    courses: Array.from(coursesMap.values()).sort((a, b) => a.courseID.localeCompare(b.courseID)),
  };
}

async function generateGameLinks() {
  const courseDirs = await readdir(pygamesBase);
  const games = [];
  const coursesMap = new Map();

  for (const courseFolder of courseDirs) {
    const coursePath = path.join(pygamesBase, courseFolder);
    const statCourse = await stat(coursePath);
    if (!statCourse.isDirectory()) continue;

    const studentDirs = await readdir(coursePath);
    const courseMatch = courseFolder.match(/^([A-ZÄÖÜa-zäöü]|\d+)_([A-ZÄÖÜa-zäöü]+)$/);
    if (!courseMatch) {
      console.warn(`⚠️ Ungültiger Kursordner "${courseFolder}"`);
      continue;
    }

    const courseID = courseMatch[1];
    const teacher = courseMatch[2];
    coursesMap.set(courseID, { courseID, teacher });  // 🟢 sofort setzen

    for (const studentDir of studentDirs) {
      const studentPath = path.join(coursePath, studentDir);
      try {
        if (!(await stat(studentPath)).isDirectory()) continue;
      } catch {
        continue;
      }

      // Ein Spiel wird angezeigt, sobald download.zip ODER web/index.html vorhanden ist.
      let downloadUrl = null;
      try {
        const statZip = await stat(path.join(studentPath, "download.zip"));
        if (statZip.isFile()) {
          downloadUrl = `/pygames/${courseFolder}/${studentDir}/download.zip`;
        }
      } catch {}

      let onlineUrl = null;
      try {
        const statWebIndex = await stat(path.join(studentPath, "web", "index.html"));
        if (statWebIndex.isFile()) {
          onlineUrl = `/pygames/${courseFolder}/${studentDir}/web/index.html`;
        }
      } catch {}

      if (!downloadUrl && !onlineUrl) continue;

      const title = studentDir.replace(/_/g, " ").replace(/\b(\w)/g, c => c.toUpperCase());

      const thumbnailUrl = await findThumbnailUrl(studentPath, `/pygames/${courseFolder}/${studentDir}`);

      // Stabile ID, unabhängig davon ob/welche URL-Variante vorhanden ist –
      // wird u. a. für die Like-Zähler verwendet.
      const id = `${courseFolder}/${studentDir}`;
      const controls = await readControls(studentPath);
      games.push({ id, courseID, teacher, title, downloadUrl, onlineUrl, thumbnailUrl, controls });
    }
  }

  return {
    games,
    courses: Array.from(coursesMap.values()).sort((a, b) => a.courseID.localeCompare(b.courseID)),
  };
}

async function writeOutputFile(dir, filename, data) {
  const fullPath = path.join(dir, filename);
  await writeFile(fullPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`✅ Wrote ${fullPath}`);
}

async function ensureOutputDirs() {
  await mkdir(websitesOutputDir, { recursive: true });
  await mkdir(gamesOutputDir, { recursive: true });
}

async function main() {
  await ensureOutputDirs();

  const { links, courses: websiteCourses } = await generateStudentPagesLinks();
  const { games, courses: gameCourses } = await generateGameLinks();

  // 📂 Write website files
  await writeOutputFile(websitesOutputDir, "links.json", links);
  await writeOutputFile(websitesOutputDir, "courses.json", websiteCourses);

  // 📂 Write game files
  await writeOutputFile(gamesOutputDir, "games.json", games);
  await writeOutputFile(gamesOutputDir, "courses.json", gameCourses);
}

main().catch(console.error);
