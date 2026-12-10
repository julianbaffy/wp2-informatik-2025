<script lang="ts">
  import type { GameLink } from "$lib/types/customTypes";
  import Download1 from "$lib/images/download1.svelte";
  import OnlineGaming from "$lib/images/online-gaming.svelte";
  import KeyboardIcon from "$lib/images/keyboard.svelte";
  import GameControlsDialog from "./GameControlsDialog.svelte";
  import LikeButton from "../LikeButton.svelte";
  import { showHeartsFor } from "$lib/stores/likes.svelte";
  import GamesThumbnailFallback from "$lib/images/GamesThumbnailFallback.png";

  let { courseID = "1", links }: { courseID: string; links: GameLink[] } = $props();

  // Nur Spiele dieses Kurses, die mindestens online oder als Download verfügbar sind
  let filteredLinks = $derived(
    links
      .filter((link) => link.courseID === courseID && (link.downloadUrl || link.onlineUrl))
      .sort((a, b) => a.title.localeCompare(b.title))
  );

  // Spiel, dessen Steuerung gerade im Fenster angezeigt wird
  let controlsGame: GameLink | null = $state(null);

  function handleImgError(event: Event) {
    (event.currentTarget as HTMLImageElement).src = GamesThumbnailFallback;
  }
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

  .empty-state .games {
    font-size: 2.5em;
    font-weight: 700;
    letter-spacing: 0.05em;
    margin: 0;
  }

  /* Name und Aktionen sind immer sichtbar – Hover hebt die Karte nur leicht an. */
  .card {
    display: flex;
    flex-direction: column;
    /* Der Tab-Bereich der Spieleseite hat pointer-events: none (Hintergrundspiel),
       daher Karten explizit wieder klick- und hoverbar machen. */
    pointer-events: auto;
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

  .thumb-wrapper {
    display: block;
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
    gap: 0.6em;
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
    /* Beschreibung kürzen, falls sehr lang */
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .link-container {
    display: flex;
    /* Abstand >= 12px, damit sich die vergrößerten Trefferflächen nicht überlappen */
    gap: 12px;
  }

  /* Sichtbar 32px, Trefferfläche per ::after aber 44 x 44px (Touch-Mindestgröße) */
  .icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    border: 1.5px solid #333;
    background: rgba(255, 255, 255, 0.6);
    color: var(--color-text);
    text-decoration: none;
    /* auch für <button> (Steuerung) */
    padding: 0;
    font: inherit;
    cursor: pointer;
    transition:
      background-color 150ms ease,
      color 150ms ease,
      transform 160ms var(--ease-out);
  }

  .icon-button::after {
    content: "";
    position: absolute;
    /* rechnet ab Innenkante des 1,5px-Rahmens: 29px + 2 x 7,5px = 44px */
    inset: -7.5px;
  }

  .icon-button :global(svg) {
    width: 18px;
    height: 18px;
  }

  @media (hover: hover) and (pointer: fine) {
    .icon-button:hover {
      background-color: #333;
      color: #fff;
    }
  }

  .icon-button:active {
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
      gap: 0.5em;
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
      <p class="games">GAME OVER</p>
      <p>Für diesen Kurs wurden noch keine Spiele veröffentlicht.</p>
    </div>
  {:else}
    {#each filteredLinks as link (link.id)}
      <article class="card">
        {#if link.onlineUrl}
          <a class="thumb-wrapper" href={link.onlineUrl} target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
            <img
              src={link.thumbnailUrl || GamesThumbnailFallback}
              alt=""
              loading="lazy"
              onerror={handleImgError}
            />
          </a>
        {:else}
          <div class="thumb-wrapper">
            <img
              src={link.thumbnailUrl || GamesThumbnailFallback}
              alt=""
              loading="lazy"
              onerror={handleImgError}
            />
          </div>
        {/if}

        <div class="card-body">
          <div class="title-row">
            <h3>{link.title}</h3>
            {#if showHeartsFor(link.courseID, 'games')}
              <LikeButton id={link.id} courseID={link.courseID} />
            {/if}
          </div>
          {#if link.description}
            <p>{link.description}</p>
          {/if}

          <div class="link-container">
            {#if link.onlineUrl}
              <a
                class="icon-button"
                href={link.onlineUrl}
                target="_blank"
                rel="noopener"
                data-tooltip="Online spielen"
                aria-label="{link.title} online spielen"
              >
                <span class="icon-wrapper"><OnlineGaming /></span>
              </a>
            {/if}
            {#if link.downloadUrl}
              <a
                class="icon-button"
                href={link.downloadUrl}
                download="Pygame von {link.title}"
                data-tooltip="Spiel herunterladen"
                aria-label="{link.title} herunterladen"
              >
                <span class="icon-wrapper"><Download1 /></span>
              </a>
            {/if}
            {#if link.controls?.length}
              <button
                type="button"
                class="icon-button"
                data-tooltip="Steuerung"
                aria-label="Steuerung von {link.title} anzeigen"
                aria-haspopup="dialog"
                onclick={() => (controlsGame = link)}
              >
                <span class="icon-wrapper"><KeyboardIcon /></span>
              </button>
            {/if}
          </div>
        </div>
      </article>
    {/each}
  {/if}
</div>

<GameControlsDialog bind:game={controlsGame} />
