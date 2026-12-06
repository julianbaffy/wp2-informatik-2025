<script lang="ts">
  import ArrowToIcon from "$lib/images/ArrowToIcon.svelte";
  import LikeButton from "../LikeButton.svelte";
  import { showHeartsFor } from "$lib/stores/likes.svelte";
  import type { WebsiteLink } from "$lib/types/customTypes";
  import websiteThumbnailFallback from "$lib/images/WebsiteThumbnailFallbackNew.png";

  let { courseID = "1", links }: { courseID: string; links: WebsiteLink[] } = $props();

  let filteredLinks = $derived(
    links
      .filter((link) => link.courseID === courseID)
      .sort((a, b) => a.title.localeCompare(b.title))
  );
</script>

<style>
  .grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5em;
    padding: 1.5em;
  }

  .empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 3em 1em;
    color: #444;
  }

  /* Name und Aktionen sind immer sichtbar – Hover hebt die Karte nur leicht an. */
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 0.55);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    border-radius: 1em;
    overflow: hidden;
    box-shadow: 0 0.35em 1.2em rgba(0, 0, 0, 0.1);
    transition:
      transform 200ms var(--ease-out),
      box-shadow 200ms var(--ease-out);
  }

  /* Zoom nur bei breitem Fenster – im schmalen 2-Spalten-Layout ragt die
     Karte sonst über den Rand bzw. in die Nachbarkarte. */
  @media (hover: hover) and (pointer: fine) and (min-width: 600px) {
    .card:hover {
      transform: scale(1.03);
      box-shadow: 0 0.8em 2em rgba(0, 0, 0, 0.18);
    }
  }

  .card:focus-within {
    box-shadow:
      0 0 0 2px var(--color-theme-2),
      0 0.8em 2em rgba(0, 0, 0, 0.18);
  }

  /* Macht die ganze Karte klickbar, ohne dass die Karte selbst ein <a> sein
     muss -> keine verschachtelten Links mit dem "In neuem Tab öffnen"-Button. */
  .card-link {
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
  }

  .card-link:focus-visible {
    outline: none;
  }

  .thumb-wrapper {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #e5e5e5;
    flex-shrink: 0;
  }

  .thumb-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .card-body {
    display: flex;
    flex-direction: column;
    gap: 0.4em;
    padding: 0.8em 1em 1em;
  }

  .title-row {
    /* Höhe einer Titelzeile (font-size x line-height des h3) */
    --title-line: calc(1.25em * 1.25);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.5em;
  }

  /* Herz genau so hoch wie eine Titelzeile -> Mittelachse auf der ersten Zeile */
  .title-row :global(.heart-button) {
    height: var(--title-line);
    padding-top: 0;
    padding-bottom: 0;
  }

  .card-body h3 {
    flex: 1;
    min-width: 0;
    margin: 0;
    padding: 0;
    font-size: 1.25em;
    font-weight: 700;
    line-height: 1.25;
    color: var(--color-text);
    overflow-wrap: break-word;
    /* Namen nicht per Silbentrennung zerteilen */
    hyphens: manual;
  }

  .card-body p {
    margin: 0;
    padding: 0;
    font-size: 0.92em;
    line-height: 1.4em;
    color: var(--color-text);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Like-Button und Pfeil liegen über dem Karten-Link */
  .title-row :global(.heart-button),
  .arrow-button {
    position: relative;
    z-index: 2;
  }

  .link-row {
    display: flex;
  }

  .arrow-button {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2em;
    height: 2em;
    border-radius: 0.6em;
    color: #333;
    transition:
      background-color 150ms ease,
      transform 160ms var(--ease-out);
  }

  @media (hover: hover) and (pointer: fine) {
    .arrow-button:hover {
      background-color: rgba(0, 0, 0, 0.08);
    }
  }

  .arrow-button:active {
    transform: scale(0.97);
  }

  /* Handy: zwei Spalten, kompaktere Karten */
  @media (max-width: 599px) {
    .grid-container {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.8em;
      padding: 0.8em 0;
    }

    .card-body {
      padding: 0.6em 0.7em 0.7em;
    }

    /* Herz bleibt oben rechts, ein langer Name bricht daneben um */
    .title-row {
      --title-line: calc(1em * 1.25);
      gap: 0.35em;
    }

    .title-row :global(.heart-button) {
      padding-left: 0;
      padding-right: 0;
      gap: 0.2em;
    }

    /* Kompakteres Herz, damit lange Vornamen nicht mitten im Wort brechen */
    .title-row :global(.heart-button .icon) {
      width: 1.25em;
      height: 1.25em;
    }

    .card-body h3 {
      font-size: 1em;
    }
  }
</style>

<div class="grid-container">
  {#if filteredLinks.length === 0}
    <div class="empty-state">
      <p class="websites text-2xl">404 NOT FOUND</p>
      <p>Für diesen Kurs wurden noch keine Websites veröffentlicht.</p>
    </div>
  {:else}
    {#each filteredLinks as link (link.id)}
      <article class="card">
        <a class="card-link" href={link.url} aria-label="Website von {link.title} öffnen"></a>

        <div class="thumb-wrapper">
          <img src={link.thumbnailUrl || websiteThumbnailFallback} alt="" loading="lazy" />
        </div>

        <div class="card-body">
          <div class="title-row">
            <h3>{link.title}</h3>
            {#if showHeartsFor(link.courseID, 'websites')}
              <LikeButton id={link.id} courseID={link.courseID} />
            {/if}
          </div>
          {#if link.description}
            <p>{link.description}</p>
          {/if}
          <div class="link-row">
            <a
              class="arrow-button"
              href={link.url}
              target="_blank"
              rel="noopener"
              data-tooltip="In neuem Tab öffnen"
              aria-label="Website von {link.title} in neuem Tab öffnen"
            >
              <ArrowToIcon />
            </a>
          </div>
        </div>
      </article>
    {/each}
  {/if}
</div>
