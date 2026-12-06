<svelte:head>
    <title>notes title</title>
</svelte:head>

<a href="/todos">
    <i class="fa-solid fa-arrow-left"></i>
    back to the board
</a>

<form class="sticky yellow" style="margin-top: 24px; padding: 24px;">
    <p>
        category:
        <select name="category">
            <option>no category</option>
            <option>5117</option>
            <option>5609</option>
            <option>4115</option>
            <option selected>research</option>
        </select>
    </p>

    <p>note</p>
    <textarea name="text" rows="6" style="width: 100%; box-sizing: border-box;">read 3 papers on mixed-initiative interfaces + write a one-paragraph summary of each before thursday's lab meeting</textarea>

    <p>
        <button type="button">Delete note</button>
        <button type="button">Mark done</button>
        <button type="submit" class="btn">Save</button>
    </p>
</form>