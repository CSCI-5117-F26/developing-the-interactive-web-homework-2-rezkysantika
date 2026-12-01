<script lang="ts">
    import { page } from "$app/state";
</script>

<svelte:head>
    <title>my stickies | {page.status}</title>
</svelte:head>

<main class="center-page">
    <div class="sticky gray" style="width: 100%; max-width: 460px; padding: 32px;">
        <p style="margin: 0 0 12px; font-size: 14px; font-weight: 600; color: #555555;">{page.status}</p>
        {#if page.status === 404}
            <h1 style="margin: 0 0 24px; font-size: 40px;">oops, error not found. sorry!</h1>
        {:else}
            <h1 style="margin: 0 0 24px; font-size: 40px;">oops, something went wrong.</h1>
        {/if}
		
        <a class="btn" href="/todos">
            <i class="fa-solid fa-arrow-left"></i>
            back to the board
        </a>
    </div>
</main>
