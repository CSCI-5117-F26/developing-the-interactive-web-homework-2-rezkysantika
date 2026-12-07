<script lang="ts">
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>my stickies | note</title>
</svelte:head>

<a href="/todos">
    <i class="fa-solid fa-arrow-left"></i>
    back to the board
</a>

<form class="sticky {data.note.color}" style="margin-top: 24px; padding: 24px;" method="POST" action="?/save">
    <p>
        category:
        <select name="category">
            <option value="">no category</option>
            {#each data.categories as category}
                <option value={category.name} selected={category.name === data.note.categoryName}>{category.name}</option>
            {/each}
        </select>
    </p>

    <p>note</p>
    <textarea name="text" rows="6" style="width: 100%; box-sizing: border-box;" value={data.note.text} required></textarea>

    <p>
        <button type="submit" formaction="?/delete">Delete note</button>
        {#if data.note.done}
            <span>this note is done</span>
        {:else}
            <button type="submit" formaction="?/markDone">Mark done</button>
        {/if}
        <button type="submit" class="btn">Save</button>
    </p>
</form>