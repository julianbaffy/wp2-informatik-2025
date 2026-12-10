<script lang="ts">
  import type { GameLink } from "$lib/types/customTypes";
  import KeyCap from "./KeyCap.svelte";

  // Ein gemeinsames Fenster für alle Karten; game = null -> geschlossen.
  let { game = $bindable(null) }: { game: GameLink | null } = $props();

  let dialog: HTMLDialogElement | undefined = $state();

  $effect(() => {
    if (!dialog) return;
    if (game && !dialog.open) dialog.showModal();
    if (!game && dialog.open) dialog.close();
  });

  // Klick auf den abgedunkelten Hintergrund schließt das Fenster
  function handleClick(event: MouseEvent) {
    if (event.target === dialog) dialog?.close();
  }
</script>

<style>
  dialog {
    /* Spieleseite setzt pointer-events: none (Hintergrundspiel) – hier wieder an */
    pointer-events: auto;
    /* globaler Reset nimmt margin weg -> Dialog wieder zentrieren */
    position: fixed;
    inset: 0;
    margin: auto;
    height: fit-content;
    width: min(30em, calc(100vw - 2em));
    max-height: calc(100dvh - 2em);
    padding: 0;
    border: none;
    border-radius: 1em;
    background: rgba(255, 255, 255, 0.92);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    box-shadow: 0 1em 3em rgba(0, 0, 0, 0.25);
    color: var(--color-text);
  }

  dialog::backdrop {
    background: rgba(20, 22, 40, 0.35);
  }

  .inner {
    padding: 1.1em 1.3em 1.3em;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1em;
    margin-bottom: 0.9em;
  }

  h2 {
    margin: 0;
    font-size: 1.25em;
    line-height: 1.25;
  }

  .subtitle {
    margin: 0.15em 0 0;
    font-size: 0.9em;
    opacity: 0.75;
  }

  .close {
    position: relative;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1.5px solid #333;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.6);
    color: inherit;
    font: inherit;
    font-size: 1.2em;
    line-height: 1;
    cursor: pointer;
  }

  .close::after {
    content: "";
    position: absolute;
    inset: -7.5px;
  }

  @media (hover: hover) and (pointer: fine) {
    .close:hover {
      background: #333;
      color: #fff;
    }
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: max-content 1fr;
    column-gap: 1em;
    row-gap: 0.7em;
    align-items: center;
  }

  li {
    display: contents;
  }

  .keys {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25em;
  }

  .text {
    font-size: 0.95em;
    line-height: 1.35;
  }

  /* Schmale Handys: Tasten über die Beschreibung */
  @media (max-width: 420px) {
    ul {
      grid-template-columns: 1fr;
      row-gap: 0.2em;
    }

    .text {
      margin-bottom: 0.6em;
    }
  }
</style>

<dialog bind:this={dialog} onclose={() => (game = null)} onclick={handleClick} aria-labelledby="steuerung-titel">
  {#if game}
    <div class="inner">
      <header>
        <div>
          <h2 id="steuerung-titel">Steuerung</h2>
          <p class="subtitle">{game.title}</p>
        </div>
        <button class="close" type="button" aria-label="Schließen" onclick={() => dialog?.close()}>×</button>
      </header>

      <ul>
        {#each game.controls ?? [] as control}
          <li>
            <span class="keys">
              {#each control.tasten as taste}
                <KeyCap label={taste} />
              {/each}
            </span>
            <span class="text">{control.text}</span>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</dialog>
