<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
</script>

<svelte:head>
    <title>my stickies | done</title>
</svelte:head>
<p>
    <a href="/done">all</a> |
    <a href="/done/5117">5117</a> |
    <a href="/done/5609">5609</a> |
    <a href="/done/4115">4115</a> |
    <a href="/done/research">research</a>
</p>

<h1 style="margin: 0; font-size: 32px;">
    <i class="fa-solid fa-square-check"></i>
    done
</h1>
<p>3 notes</p>
<section class="note-grid">
    <StickyNote note={{ id: "4", text: "renew bus pass", done: true, categoryName: "no category", color: "gray" }} />
    <StickyNote note={{ id: "5", text: "submit lab 3 write-up", done: true, categoryName: "5609", color: "pink" }} />
    <StickyNote note={{ id: "6", text: "read chapter 8", done: true, categoryName: "4115", color: "blue" }} />
</section>