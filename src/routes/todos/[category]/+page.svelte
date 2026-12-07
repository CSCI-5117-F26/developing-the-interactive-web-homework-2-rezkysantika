<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>my stickies | {data.category.name}</title>
</svelte:head>

<p style="display: flex; flex-wrap: wrap; gap: 6px;">
    <a href="/todos">all</a>
    {#each data.categories as category}
        <span>|</span>
        {#if category.name === data.category.name}
            <strong>{category.name}</strong>
        {:else}
            <a href="/todos/{category.name}">{category.name}</a>
        {/if}
    {/each}
</p>

<form class="quick-add">
    <input name="name" value={data.category.name} />
    <button type="submit" class="btn">Save</button>
</form>

<form>
    <button type="submit" class="btn" style="background-color: #b3261e;">
        <i class="fa-regular fa-trash-can"></i>
        Delete category
    </button>
</form>

<form class="quick-add" style="margin-top: 20px;" method="POST" action="?/createNote">
    <input name="text" placeholder="write something down..." required />
    <span>{data.category.name}</span>
    <button type="submit" class="btn">Add note</button>
</form>

<p>{data.notes.length} notes</p>

<section class="note-grid">
    {#each data.notes as note}
        <StickyNote note={note} />
    {:else}
        <p>nothing in {data.category.name} yet!</p>
    {/each}
</section>