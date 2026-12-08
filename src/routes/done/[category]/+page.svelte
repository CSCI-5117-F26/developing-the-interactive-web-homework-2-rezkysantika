<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>done | {data.category.name}</title>
</svelte:head>

<div style="display: flex; flex-direction: column; gap: 20px;">
    <nav style="display: flex; flex-wrap: wrap; gap: 8px;">
        <a class="chip" style="background-color: white;" href="/done">all</a>
        {#each data.categories as category}
            <a class="chip {category.color}" class:current={category.name === data.category.name} href="/done/{category.name}">{category.name}</a>
        {/each}
    </nav>

    <div style="display: flex; align-items: center; gap: 12px;">
        <i class="fa-solid fa-square-check" style="font-size: 26px;"></i>
        <h1 style="margin: 0; font-size: 28px;">done</h1>
        <span style="font-size: 13px; color: #555555;">
            {data.notes.length}
            {#if data.notes.length === 1}note{:else}notes{/if}
            in {data.category.name}
        </span>
    </div>

    <section class="note-grid">
        {#each data.notes as note}
            <StickyNote note={note} />
        {:else}
            <p style="grid-column: 1 / -1;">nothing done in {data.category.name} yet.</p>
        {/each}
    </section>
</div>