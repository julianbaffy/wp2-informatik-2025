<svelte:head>
    <title>Impressum und Datenschutz</title>
    <meta name="description" content="Impressum und Datenschutzhinweise" />
</svelte:head>

<div class="text-column legal">
    <h1>Impressum</h1>

    <p>
        Verantwortlich: Julian Baldauf<br />
        <br />
        Direkter Kontakt: j.baldauf@apostelgymnasium.de
    </p>

    <h1 id="datenschutz">Datenschutz</h1>

    <p>
        Diese Website zeigt Projekte aus dem Wahlpflichtfach Informatik. Sie verwendet
        <strong>keine</strong> Analyse- oder Tracking-Werkzeuge, keine Werbung und keine
        Social-Media-Plugins. Verantwortlich für die Datenverarbeitung ist die oben im Impressum
        genannte Person.
    </p>

    <h2>Hosting</h2>
    <p>
        Die Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf einer Seite verarbeitet der
        Hoster technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und
        Browsertyp, um die Seite auszuliefern und vor Missbrauch zu schützen. Diese Daten können
        auch in den USA verarbeitet werden. Rechtsgrundlage ist unser berechtigtes Interesse an
        einem sicheren und funktionsfähigen Betrieb (Art. 6 Abs. 1 lit. f DSGVO).
    </p>

    <h2>Cookies</h2>
    <p>
        Es werden nur technisch notwendige Cookies verwendet. Ein Cookie-Banner ist daher nicht
        erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
    </p>
    <ul>
        <li>
            <strong>voter_id</strong>: wird erst gesetzt, wenn du bei einem Projekt auf das Herz
            klickst. Es enthält eine zufällige Kennung ohne Bezug zu deiner Person und sorgt dafür,
            dass jeder Browser ein Projekt nur einmal liken kann. Speicherdauer: 1 Jahr. Du kannst
            das Cookie jederzeit in deinem Browser löschen.
        </li>
        <li>
            <strong>admin_session</strong>: nur für die Anmeldung der Lehrkraft im
            Verwaltungsbereich. Speicherdauer: höchstens 7 Tage, wird beim Abmelden gelöscht.
        </li>
    </ul>

    <h2>Likes</h2>
    <p>
        Die Anzahl der Likes und die zufällige Kennung aus dem Cookie <em>voter_id</em> werden in
        einer Datenbank bei Upstash Inc. gespeichert. Namen, E-Mail-Adressen oder IP-Adressen werden
        dabei nicht gespeichert. Die Like-Zähler können im Verwaltungsbereich zurückgesetzt werden.
    </p>

    <h2>Online-Spiele</h2>
    <p>
        Wenn du ein Spiel mit „Online spielen“ öffnest, lädt dein Browser die dafür nötige
        Python-Umgebung von <em>pygame-web.github.io</em> (GitHub Inc., USA). Dabei wird deine
        IP-Adresse an GitHub übertragen. Das geschieht nur, wenn du ein Spiel aktiv startest.
    </p>

    <h2>Externe Links</h2>
    <p>
        Links zu anderen Websites (z. B. Schulhomepage, GitHub, Mu-Editor) werden erst beim
        Anklicken aufgerufen. Für deren Inhalte und Datenverarbeitung sind die jeweiligen
        Anbieter verantwortlich.
    </p>

    <h2>Deine Rechte</h2>
    <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und
        Widerspruch (Art. 15–21 DSGVO). Wende dich dazu an die oben genannte Kontaktadresse.
        Außerdem kannst du dich bei der Aufsichtsbehörde beschweren, z. B. bei der
        Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen.
    </p>
</div>

<style>
    .legal {
        max-width: 46rem;
    }

    .legal h1 {
        margin-top: 1.5em;
    }

    .legal h1:first-child {
        margin-top: 12px;
    }

    .legal h2 {
        font-size: 1.15rem;
        font-weight: 700;
        margin-top: 1.2em;
        margin-bottom: 0;
    }

    .legal ul {
        list-style: disc;
        padding-left: 1.8em;
        line-height: 1.5;
    }

    .legal li + li {
        margin-top: 0.5em;
    }
</style>
