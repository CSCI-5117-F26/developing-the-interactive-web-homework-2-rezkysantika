<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { page } from "$app/state";
	import Navbar from "#lib/components/Navbar.svelte";
	import '../app.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if page.error}
	{@render children()}
{:else if page.url.pathname === "/"}
	{@render children()}
{:else}
	<Navbar />
	<main class="board">
		{@render children()}
	</main>
{/if}