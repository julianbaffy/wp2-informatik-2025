<script lang="ts">
  import keyImg from "$lib/images/keys/key.webp";
  import keyWideImg from "$lib/images/keys/key-wide.webp";

  // Ein Zeichen (Buchstabe, Ziffer, Pfeil) -> quadratische Taste,
  // längere Namen (Leertaste, Enter, Shift links, Num 0) -> lange Taste,
  // "Maus" -> Maus-Symbol.
  let { label }: { label: string } = $props();

  let isMouse = $derived(label.trim().toLowerCase() === "maus");
  let isWide = $derived([...label.trim()].length > 1);
</script>

<style>
  .key {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    height: 2.4em;
    /* Beschriftung sitzt auf der hellen Oberseite, nicht auf der Schattenkante */
    padding-bottom: 0.45em;
    box-sizing: border-box;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    color: #222;
    font-family: inherit;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
  }

  .square {
    width: 2.3em;
    font-size: 1em;
  }

  .wide {
    min-width: 7em;
    padding-left: 0.9em;
    padding-right: 0.9em;
    font-size: 0.8em;
    height: 3em;
  }

  .mouse {
    width: 2.4em;
    height: 2.4em;
    flex-shrink: 0;
  }
</style>

{#if isMouse}
  <svg class="mouse" viewBox="0 0 40 40" role="img" aria-label="Maus">
    <defs>
      <linearGradient id="maus-grau" x1="0" x2="1">
        <stop offset="0" stop-color="#f4f4f4" />
        <stop offset="1" stop-color="#c9c9cc" />
      </linearGradient>
    </defs>
    <rect x="9" y="2" width="22" height="36" rx="11" fill="url(#maus-grau)" stroke="#1a1a1a" stroke-width="2" />
    <path d="M20 2v13M9.5 15h21" stroke="#1a1a1a" stroke-width="1.6" fill="none" />
    <path d="M10 13 a10 10 0 0 1 9 -10 v12 h-9z" fill="#8a8a8f" opacity="0.55" />
  </svg>
{:else}
  <kbd
    class="key"
    class:wide={isWide}
    class:square={!isWide}
    style="background-image: url({isWide ? keyWideImg : keyImg})"
  >{label}</kbd>
{/if}
