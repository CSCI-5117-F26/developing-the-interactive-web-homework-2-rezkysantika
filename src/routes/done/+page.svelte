<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>my stickies | done</title>
</svelte:head>

<h1 style="margin: 0; font-size: 32px;">
    <i class="fa-solid fa-square-check"></i>
    done
</h1>
<p>{data.notes.length} notes</p>

<section class="note-grid">
    {#each data.notes as note}
        <StickyNote note={note} />
    {:else}
        <p>nothing done yet. you got this!</p>
    {/each}
</section>