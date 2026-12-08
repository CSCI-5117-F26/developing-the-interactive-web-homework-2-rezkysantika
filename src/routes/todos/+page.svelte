<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>my stickies | to do</title>
</svelte:head>

<div style="display: flex; flex-direction: column; gap: 20px;">
    <nav style="display: flex; flex-wrap: wrap; gap: 8px;">
        <a class="chip chip-black" href="/todos">all</a>
        {#each data.categories as category}
            <a class="chip {category.color}" href="/todos/{category.name}">{category.name}</a>
        {/each}
    </nav>

    <form class="quick-add" method="POST" action="?/createCategory">
        <input type="text" name="name" placeholder="category name" required />
        <select name="color">
            <option>yellow</option>
            <option>pink</option>
            <option>blue</option>
            <option>green</option>
            <option>gray</option>
        </select>
        <button type="submit" class="btn">Add category</button>
    </form>

    <form class="quick-add" method="POST" action="?/createNote">
        <input type="text" name="text" placeholder="write something down..." required />
        <select name="category">
            <option value="">no category</option>
            {#each data.categories as category}
                <option value={category.name}>{category.name}</option>
            {/each}
        </select>
        <button type="submit" class="btn">Add note</button>
    </form>

    <p>{data.notes.length} notes</p>

    <section class="note-grid">
        {#each data.notes as note}
            <StickyNote note={note} />
        {:else}
            <p>nothing here yet, write something down!</p>
        {/each}
    </section>
</div>