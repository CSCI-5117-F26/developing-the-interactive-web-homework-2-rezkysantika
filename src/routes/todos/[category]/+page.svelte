<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
</script>

<svelte:head>
    <title>my stickies | research</title>
</svelte:head>

<p>
    <a href="/todos">all</a> |
    <a href="/todos/5117">5117</a> |
    <a href="/todos/5609">5609</a> |
    <a href="/todos/4115">4115</a> |
    <strong>research</strong>
</p>

<form class="quick-add">
    <input name="name" value="research" />
    <button type="submit" class="btn">Save</button>
</form>

<form>
    <button type="submit" class="btn" style="background-color: #b3261e;">
        <i class="fa-regular fa-trash-can"></i>
        Delete category
    </button>
</form>

<form class="quick-add" style="margin-top: 20px;">
    <input name="text" placeholder="write something down..." />
    <span>research</span>
    <button type="submit" class="btn">Add note</button>
</form>

<p>2 notes</p>
<section class="note-grid">
    <StickyNote note={{ id: "1", text: "read 3 papers on mixed-initiative interfaces", done: false, categoryName: "research", color: "yellow" }} />
    <StickyNote note={{ id: "7", text: "update interface for the user study", done: false, categoryName: "research", color: "yellow" }} />
</section>