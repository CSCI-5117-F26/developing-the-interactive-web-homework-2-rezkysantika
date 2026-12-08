<script lang="ts">
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>my stickies | note</title>
</svelte:head>

<div class="note-page">
    <a href="/todos" style="align-self: flex-start; color: #1f1f1f;">
        <i class="fa-solid fa-arrow-left"></i>
        back to the board
    </a>

    <form class="sticky {data.note.color} note-form" method="POST" action="?/save">
        <p style="margin: 0;">
            category:
            <select name="category">
                <option value="">no category</option>
                {#each data.categories as category}
                    <option value={category.name} selected={category.name === data.note.categoryName}>{category.name}</option>
                {/each}
            </select>
        </p>

        <label for="note-text" style="font-size: 13px; font-weight: 600; color: #555555;">note</label>
        <textarea id="note-text" class="note-box" name="text" rows="6" value={data.note.text} required></textarea>

        <div class="title-row">
            <button type="submit" class="delete-link" formaction="?/delete">
                <i class="fa-regular fa-trash-can"></i>
                Delete note
            </button>

            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                {#if data.note.done}
                    <span style="align-self: center;">this note is done</span>
                {:else}
                    <button type="submit" class="btn btn-light" formaction="?/markDone">
                        <i class="fa-solid fa-check"></i>
                        Mark done
                    </button>
                {/if}
                <button type="submit" class="btn">Save</button>
            </div>
        </div>
    </form>
</div>

<style>
    .note-page {
        max-width: 720px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .note-form {
        display: flex;
        flex-direction: column;
        gap: 18px;
        padding: 20px 24px 24px;
    }

    .note-box {
        width: 100%;
        min-height: 160px;
        box-sizing: border-box;
        padding: 10px 14px;
        border: 1px solid rgba(0, 0, 0, 0.18);
        border-radius: 3px;
        background-color: rgba(255, 255, 255, 0.45);
        font-family: inherit;
        font-size: 17px;
        line-height: 1.5;
        resize: vertical;
    }

    .delete-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0;
        border: none;
        background: none;
        color: #b3261e;
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 3px;
        cursor: pointer;
    }
</style>