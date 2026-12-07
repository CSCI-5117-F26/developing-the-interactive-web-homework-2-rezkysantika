<script lang="ts">
    let { note } = $props();
</script>

<div class="sticky note-card {note.color}" class:done={note.done}>
    <div style="display: flex; align-items: center; gap: 2px; padding: 6px 14px 4px 4px;">
        {#if note.done}
            <span class="check"><i class="fa-solid fa-square-check"></i></span>
        {:else}
            <form method="POST" action="?/markDone">
                <input type="hidden" name="id" value={note.id} />
                <button class="check" type="submit" aria-label="Mark done: {note.text}">
                    <i class="fa-regular fa-square"></i>
                </button>
            </form>
        {/if}
        <a class="note-text" href="/todo/{note.id}">{note.text}</a>
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; padding: 0 8px 10px 48px; font-size: 13px; color: #555555;">
        <span>{note.categoryName}</span>
        {#if note.done}
            <form method="POST" action="?/restore">
                <input type="hidden" name="id" value={note.id} />
                <button class="restore" type="submit">restore</button>
            </form>
        {/if}
    </div>
</div>

<style>
    .note-card {
        border-top-width: 8px;
        box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08), 0 8px 16px -10px rgba(0, 0, 0, 0.3);
    }

    .check {
        flex: none;
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        background: none;
        color: #1f1f1f;
        font-size: 20px;
        cursor: pointer;
    }

    .note-text {
        flex: 1;
        min-width: 0;
        color: #1f1f1f;
        text-decoration: none;
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .note-text:hover {
        text-decoration: underline;
    }

    .note-card.done {
        background-color: #f7f7f5;
        box-shadow: 0 1px 1px rgba(0, 0, 0, 0.06);
    }

    .done .note-text {
        color: #555555;
        text-decoration: line-through;
    }

    .restore {
        padding: 8px;
        border: none;
        background: none;
        color: #1f1f1f;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 3px;
        cursor: pointer;
    }
</style>