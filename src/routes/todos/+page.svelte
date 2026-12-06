<script lang="ts">
    import StickyNote from "#lib/components/StickyNote.svelte";
</script>

<svelte:head>
    <title>my stickies | to do</title>
</svelte:head>

<p>
    <a href="/todos">all</a> |
    <a href="/todos/5117">5117</a> |
    <a href="/todos/5609">5609</a> |
    <a href="/todos/4115">4115</a> |
    <a href="/todos/research">research</a>
</p>

<form class="quick-add">
    <input name="name" placeholder="category name" />
    <select name="color">
        <option>yellow</option>
        <option>pink</option>
        <option>blue</option>
        <option>green</option>
        <option>gray</option>
    </select>
    <button type="submit" class="btn">Add category</button>
</form>

<form class="quick-add">
    <input name="text" placeholder="write something down..." />
    <select name="category">
        <option>no category</option>
        <option>5117</option>
        <option>5609</option>
        <option>4115</option>
        <option>research</option>
    </select>
    <button type="submit" class="btn">Add note</button>
</form>

<p>Notes</p>

<section class="note-grid">
    <StickyNote note={{ id: "1", text: "read 3 papers on mixed-initiative interfaces", done: false, categoryName: "research", color: "yellow" }} />
    <StickyNote note={{ id: "2", text: "fill in hw2 README fields", done: false, categoryName: "5117", color: "green" }} />
    <StickyNote note={{ id: "3", text: "study for quiz 6", done: false, categoryName: "4115", color: "blue" }} />
</section>