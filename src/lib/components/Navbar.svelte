<script lang="ts">
    import { page } from "$app/state";
</script>

<header class="navbar">
    <h2>
        <a href="/todos">
            <i class="fa-solid fa-note-sticky"></i>
            my stickies
        </a>
    </h2>
    <ul id="menu">
        <li><a class:active={page.url.pathname === "/todos"} href="/todos">To Do</a></li>
        <li><a class:active={page.url.pathname === "/done"} href="/done">Done</a></li>
    </ul>
    <a href="/" style="margin-left: auto;">
        <i class="fa-solid fa-right-from-bracket"></i>
        Log out
    </a>
</header>

<style>
    .navbar {
        position: sticky;
        top: 0;
        z-index: 10;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 1.75rem;
        padding: 1rem 1.5rem;
        background-color: #FFD15C;
    }

    .navbar h2 {
        margin: 0;
        font-size: 1.25rem;
    }

    .navbar a {
        color: black;
        text-decoration: none;
    }

    ul#menu {
        display: flex;
        gap: 1.75rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    ul#menu a.active {
        font-weight: 700;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 6px;
    }
</style>