<script lang="ts">
    
    import GameGrid from "./GameGrid.svelte";
    import GameTabsControls from "./GameTabsControls.svelte";
    import { onMount, } from "svelte";
    import type { WebsiteLink } from '$lib/types/customTypes';
    import { page } from "$app/state";
    import { replaceState } from "$app/navigation";

    let {courses, links, startPosition='auto', smallButtons=false } = $props();

    let currentPosition=$state('1');

    function updateSearchParams(courseID: string){
        const params = new URLSearchParams(page.url.searchParams);
        params.set('course', courseID);

        const newUrl = `${page.url.pathname}?${params.toString()}`;

        replaceState(newUrl, { replaceState: true, keepFocus: true, noScroll: true });
    }

    // updateUrl = false beim ersten Laden: replaceState darf erst aufgerufen
    // werden, wenn der SvelteKit-Router fertig initialisiert ist – sonst wirft
    // es einen Fehler, der u. a. das Laden der Like-Zähler abbricht.
    function openTab(id: string, updateUrl = true){
        currentPosition=id;
        var i;
        var x = document.getElementsByClassName("tab-item") as HTMLCollectionOf<HTMLElement>;
        for (i = 0; i < x.length; i++) {
            x[i].style.display = "none";
        }
        const el = document.getElementById(id);
        if (el) {
            el.style.display = "block";
        }
        if (updateUrl) updateSearchParams(id);
    }
    
    // Pfeiltasten wechseln zwischen den Kurs-Tabs (WAI-ARIA Tabs-Muster)
    function handleTabKeydown(event: KeyboardEvent) {
        const ids = courses.map((c: { courseID: string }) => c.courseID);
        const index = ids.indexOf(currentPosition);
        let next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % ids.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + ids.length) % ids.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = ids.length - 1;
        if (next < 0) return;
        event.preventDefault();
        openTab(ids[next]);
        document.getElementById(`tab-${ids[next]}`)?.focus();
    }

    // Intersection-Observer for tab-controls sentinel

    let tabContainer: HTMLDivElement;
	let isSticky = $state(false);

	// Intersection Observer einrichten
	onMount(() => {
        let resolved = false;

        // 1. StartPosition aus Props
        if (startPosition !== 'auto') {
            currentPosition = startPosition;
            openTab(startPosition, false);
            resolved = true;
        }
        
        // 2. Wenn es einen searchParam gibt
        if (!resolved) {
            const params = new URLSearchParams(window.location.search);
            const param = params.get('course');
            if (param) {
                currentPosition = param;
                openTab(param, false);
                resolved = true;
            }
        }
        
        // 3. Erster nicht-leerer Kurs
            if (!resolved && courses.length > 0 && links.length > 0) {
                for (let course of courses) {
                    if (links.some((link: WebsiteLink) => link.courseID === course.courseID)) {
                        currentPosition = course.courseID;
                        openTab(course.courseID, false);
                        resolved = true;
                        break;
                    }
                }
            }
        
         // 4. Fallback: erster Kurs
        if (!resolved && courses.length > 0) {
            currentPosition = courses[0].courseID;
            openTab(currentPosition, false);
        }

		function checkSticky() {
			const rect = tabContainer?.getBoundingClientRect();
			isSticky = rect?.top <= 14;
		}

		window.addEventListener('scroll', checkSticky, { passive: true });
		checkSticky();

		return () => {
			window.removeEventListener('scroll', checkSticky);
		};
	});
</script>


<div class="tab-container w-full mt-8" bind:this={tabContainer}>
	{#if isSticky}
		<div class="sticky-blur-overlay pointer-events-none"></div>
	{/if}

    <div class="tab-controls sticky top-14 w-full h-auto relative z-20 overflow-hidden">
		<div class="tab-buttons-inner w-full h-auto flex pb-4" role="tablist" aria-label="Kurse" tabindex="-1" onkeydown={handleTabKeydown}>
			{#each courses as course}
				<div class="button-container w-full text-center py-4 border-gray-400 z-15 {currentPosition === course.courseID ? 'border-x border-t rounded-t-[8px] bg-gradient-to-b from-white to-transparent' : 'border-b-1 hover:bg-gradient-to-t hover:from-white hover:to-transparent'} transition-colors duration-200">
					<GameTabsControls courseID={course.courseID} courseTeacher={course.teacher} isActive={currentPosition === course.courseID} smallButtons={smallButtons} openTab={openTab} count={links.filter((l: any) => l.courseID === course.courseID && (l.downloadUrl || l.onlineUrl)).length} />
				</div>
			{/each}
		</div>
	</div>
    <div class="tab-content w-full">
        {#each courses as course, i}
            <div id={course.courseID} role="tabpanel" aria-labelledby="tab-{course.courseID}" class="tab-item {currentPosition === course.courseID ? 'block' : 'hidden'}">
                <GameGrid courseID={course.courseID} links={links} />
            </div>
        {/each}
    </div>
</div>

<style>
    .tab-controls::before {
	content: "";
	position: absolute;
	top: 0;
    left: -4em;
    right: -4em;
    height: 5em;
	-webkit-backdrop-filter: blur(50px);
    backdrop-filter: blur(50px);
	mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
	-webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
	pointer-events: none;
	z-index: 0;
}

    .tab-controls{
        overflow-x: hidden;
        pointer-events: auto;
    }

    .tab-buttons-inner{
        overflow-x: hidden;
    }

.sticky-blur-overlay {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height:8em; /* oder größer bei Bedarf */
	-webkit-backdrop-filter: blur(30px);
    backdrop-filter: blur(30px);
	mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
	-webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
	z-index: 10; /* unter .tab-controls (z-20), aber über allem anderen */
}

.tab-container{
    pointer-events: none;
}

</style>