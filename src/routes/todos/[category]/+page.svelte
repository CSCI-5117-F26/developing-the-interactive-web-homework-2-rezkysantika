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

<form class="quick-add" method="POST" action="?/renameCategory">
    <input name="name" value={data.category.name} required />
    <button type="submit" class="btn">Save</button>
</form>

<button type="button" class="btn" style="background-color: #b3261e;" command="show-modal" commandfor="delete-category-dialog">
    <i class="fa-regular fa-trash-can"></i>
    Delete category
</button>

<dialog id="delete-category-dialog" class="sticky yellow" style="max-width: 420px; padding: 28px 32px; border-width: 12px 0 0;">
    <h2 style="margin: 0 0 12px; font-size: 28px;">Delete {data.category.name}?</h2>
    <p style="margin: 0 0 24px; font-size: 17px;">Your notes stay, they just won't have a category anymore.</p>

    <form method="POST" action="?/deleteCategory" style="display: flex; justify-content: flex-end; gap: 12px;">
        <button type="button" class="btn btn-light" command="close" commandfor="delete-category-dialog">Cancel</button>

        <button type="submit" class="btn" style="background-color: #b3261e;">
            <i class="fa-regular fa-trash-can"></i>
            Delete
        </button>
    </form>
</dialog>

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

<style>
    #delete-category-dialog::backdrop {
        background-color: rgba(0, 0, 0, 0.4);
    }
</style>