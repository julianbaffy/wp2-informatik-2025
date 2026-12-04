<script lang="ts">
    let { courseID, courseTeacher, isActive, smallButtons, openTab, count = 0 } = $props();
</script>

<button
    role="tab"
    id="tab-{courseID}"
    aria-selected={isActive}
    tabindex={isActive ? 0 : -1}
    aria-controls={courseID}
    aria-label="Kurs {courseID} ({courseTeacher}), {count} {count === 1 ? 'Spiel' : 'Spiele'}"
    onclick={() => openTab(courseID)}
    class="tab-button w-full -my-3 flex flex-col justify-center text-center items-center
    {isActive ? 'active' : 'inactive'} {smallButtons ? 'smallButtons' : ''}"
>
    <div class="button-content games" aria-hidden="true">
        <div class="left-column">
            <span class="if">IF</span>
            <span class="teacher">{courseTeacher}</span>
        </div>
        <span class="course-id">{courseID}</span>
    </div>
    <span class="course-count" aria-hidden="true">{count} {count === 1 ? 'Spiel' : 'Spiele'}</span>
</button>

<style>
.tab-button {
    opacity: 0.7;
    transition: opacity 200ms ease;
}

.tab-button.active {
    opacity: 1;
}

.button-content {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 75px;
    gap: 8px;
    margin-top: -2.2em;
    margin-bottom: -1.1em;
    transform: scale(0.93);
    transition: transform 200ms var(--ease-out);
}

.tab-button.active .button-content {
    transform: scale(1);
}

.left-column {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: end;
}

.if {
    font-size: 60px;
    line-height: 0.6;
}

.teacher {
    font-size: 35px;
    line-height: 0.35;
}

.course-id {
    font-size: 115px;
    font-weight: 700;
    display: flex;
    align-items: center;
    line-height: 1;
    opacity: 0.8;
    margin-top: -0.1em;
    transition: color 200ms ease;
}

.tab-button.active .course-id {
    color: var(--color-theme-1);
}

.course-count {
    font-family: var(--font-body);
    font-size: 0.75rem;
    line-height: 1;
    margin-top: 0.9em;
    color: var(--color-text);
}

@media (hover: hover) and (pointer: fine) {
    .tab-button:hover:not(.active) {
        opacity: 0.85;
    }

    .tab-button:hover:not(.active) .button-content {
        transform: scale(1);
    }

    .tab-button:hover .course-id {
        color: var(--color-theme-1);
    }
}

.tab-button:active .button-content {
    transform: scale(0.95);
}

/* small Buttons */
.tab-button.smallButtons .button-content {
    width: 60px;
    gap: 4px;
    margin-top: -1.3em;
    margin-bottom: -0.3em;
}

.tab-button.smallButtons .teacher {
    display: none;
}

.tab-button.smallButtons .course-id {
    font-size: 60px;
    margin-top: 0;
}

.tab-button.smallButtons .course-count {
    margin-top: 0.4em;
}
</style>
