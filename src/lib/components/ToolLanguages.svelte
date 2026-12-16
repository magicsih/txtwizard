<script lang="ts">
	import { editions, localePath, type EditionPath } from '$lib/tools/language';
	import { resolve } from '$app/paths';
	export let code: string;
	export let path: EditionPath;
	const base = 'https://www.txtwizard.net';
</script>

<svelte:head>
	{#each editions as [lang] (lang)}
		<link rel="alternate" hreflang={lang} href={base + localePath(lang, path)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={base + path} />
</svelte:head>
<div class="editions">
	{#each editions as [lang, label] (lang)}
		<a
			{lang}
			dir="auto"
			aria-current={lang === code ? 'page' : undefined}
			href={resolve(localePath(lang, path) as import('$app/types').Pathname, {})}>{label}</a
		>
	{/each}
</div>

<style>
	.editions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.85rem;
		max-width: 58rem;
		line-height: 2;
		border-top: 1px solid var(--bg-3);
		padding-top: 1rem;
		font-size: 0.9rem;
		justify-content: center;
		margin: 1rem auto;
		text-align: center;
	}
	[aria-current] {
		color: var(--fg-1);
		text-decoration: none;
		font-weight: 700;
	}
</style>
