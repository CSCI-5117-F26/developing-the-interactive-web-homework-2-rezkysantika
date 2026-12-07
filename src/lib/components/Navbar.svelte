<script lang="ts">
    import { page } from "$app/state";
    import { authClient } from "#lib/auth-client.js";
    const session = authClient.useSession();

    async function logOut() {
        await authClient.signOut();
        window.location.href = "/";
    }
</script>

<header class="navbar">
    <h2>
        <a href="/todos">
            <i class="fa-solid fa-note-sticky"></i>
            my stickies
        </a>
    </h2>
    <ul id="menu">
        <li><a class:active={page.url.pathname.startsWith("/todos")} href="/todos">To Do</a></li>
        <li><a class:active={page.url.pathname.startsWith("/done")} href="/done">Done</a></li>
    </ul>

    <button type="button" class="logout-button" command="show-modal" commandfor="logout-dialog">
        <i class="fa-solid fa-right-from-bracket"></i>
        Log out
    </button>
</header>

<dialog id="logout-dialog" class="sticky yellow" style="max-width: 420px; padding: 28px 32px; border-width: 12px 0 0;">
    <h2 style="margin: 0 0 12px; font-size: 28px;">Log out?</h2>
    {#if $session.data}
        <p style="margin: 0 0 24px; font-size: 17px;">Are you sure you want to log out from <b>{$session.data.user.name}</b>?</p>
    {:else}
        <p style="margin: 0 0 24px; font-size: 17px;">Are you sure you want to log out?</p>
    {/if}

    <div style="display: flex; justify-content: flex-end; gap: 12px;">
        <button type="button" class="btn btn-light" command="close" commandfor="logout-dialog">Cancel</button>

        <button type="button" class="btn" style="background-color: #8c231e;" onclick={logOut}>
            <i class="fa-solid fa-right-from-bracket"></i>
            Log out
        </button>
    </div>
</dialog>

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

    .logout-button {
        margin-left: auto;
        background: none;
        border: none;
        font: inherit;
        cursor: pointer;
    }

    ul#menu a.active {
        font-weight: 700;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 6px;
    }

    #logout-dialog::backdrop {
        background-color: rgba(0, 0, 0, 0.4);
    }
</style>