<script lang="ts">
    let { courseID, courseTeacher, isActive, smallButtons, openTab, count = 0 } = $props();
</script>

<button
    role="tab"
    id="tab-{courseID}"
    aria-selected={isActive}
    tabindex={isActive ? 0 : -1}
    aria-controls={courseID}
    aria-label="Kurs {courseID} ({courseTeacher}), {count} {count === 1 ? 'Website' : 'Websites'}"
    onclick={() => openTab(courseID)}
    class="tab-button w-full -my-3 flex flex-col justify-center text-center items-center
    {isActive ? 'active' : 'inactive'} {smallButtons ? 'smallButtons' : ''}"
>
    <div class="flex justify-center items-center" aria-hidden="true">
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 100 100"
            stroke-width="10"
            stroke="currentColor"
            class="w-[14px] h-[14px] bracket leftBracket"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <path d="M 0 50 L 100 0" />
            <path d="M 0 50 L 100 100" />
        </svg>

        <div class="button-content websites">
            <div class="left-column">
                <span class="if">IF</span>
                <span class="teacher">{courseTeacher}</span>
            </div>
            <span class="course-id">{courseID}</span>
        </div>

        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 100 100"
            stroke-width="10"
            stroke="currentColor"
            class="w-[14px] h-[14px] bracket rightBracket"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <path d="M 0 0 L 100 50" />
            <path d="M 100 50 L 0 100" />
        </svg>
    </div>
    <span class="course-count" aria-hidden="true">{count} {count === 1 ? 'Website' : 'Websites'}</span>
</button>

<style>
.tab-button {
    --bracket-shift: 0.625em;
    opacity: 0.7;
    transition: opacity 200ms ease;
}

.tab-button.active {
    opacity: 1;
}

.button-content {
    margin-left: 8px;
    margin-right: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 75px;
    gap: 8px;
}

.left-column {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: end;
}

.if {
    font-size: 24px;
    line-height: 1;
}

.teacher {
    font-size: 14px;
    line-height: 0.9;
}

.course-id {
    font-size: 51px;
    font-weight: 700;
    display: flex;
    align-items: center;
    line-height: 1;
    opacity: 0.8;
    transition: color 200ms ease;
}

.tab-button.active .course-id {
    color: var(--color-theme-1);
}

.course-count {
    font-family: var(--font-body);
    font-size: 0.75rem;
    line-height: 1;
    margin-top: 0.5em;
    color: var(--color-text);
}

/* Klammern < > gleiten beim Hover/aktiven Tab nach außen */
.bracket {
    opacity: 0.5;
    transform: translateX(0);
    transition:
        transform 200ms var(--ease-out),
        opacity 200ms ease;
}

.tab-button.active .bracket {
    opacity: 1;
}

.tab-button.active .leftBracket {
    transform: translateX(calc(-1 * var(--bracket-shift)));
}

.tab-button.active .rightBracket {
    transform: translateX(var(--bracket-shift));
}

@media (hover: hover) and (pointer: fine) {
    .tab-button:hover:not(.active) {
        opacity: 0.85;
    }

    .tab-button:hover .course-id {
        color: var(--color-theme-1);
    }

    .tab-button:hover .bracket {
        opacity: 1;
    }

    .tab-button:hover .leftBracket {
        transform: translateX(calc(-1 * var(--bracket-shift)));
    }

    .tab-button:hover .rightBracket {
        transform: translateX(var(--bracket-shift));
    }
}

.tab-button:active .button-content {
    transform: scale(0.95);
}

/* small Buttons */
.tab-button.smallButtons {
    --bracket-shift: 0.3em;
}

.tab-button.smallButtons .button-content {
    width: 60px;
    gap: 4px;
    margin-left: 0px;
    margin-right: 0px;
}

.tab-button.smallButtons .teacher {
    display: none;
}

.tab-button.smallButtons .course-id {
    font-size: 32px;
}

.tab-button.smallButtons .bracket {
    width: 10px;
    height: 10px;
}

@media (max-width: 420px) {
    .tab-button.smallButtons .bracket {
        display: none;
    }
}
</style>
