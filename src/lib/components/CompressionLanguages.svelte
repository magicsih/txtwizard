<script lang="ts">
	import { editions, localePath } from '$lib/tools/language';
	import { resolve } from '$app/paths';
	export let code: string;
</script>

<svelte:head>
	{#each editions as [lang] (lang)}
		<link rel="alternate" hreflang={lang} href={'https://www.txtwizard.net' + localePath(lang)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href="https://www.txtwizard.net/compression" />
</svelte:head>
<div class="editions">
	{#each editions as [lang, label] (lang)}
		{#if lang === 'en'}
			<a
				lang="en"
				aria-current={lang === code ? 'page' : undefined}
				href={resolve('/compression', {})}>{label}</a
			>
		{:else}
			<a
				{lang}
				aria-current={lang === code ? 'page' : undefined}
				href={resolve('/[lang]/compression', { lang })}>{label}</a
			>
		{/if}
	{/each}
</div>

<style>
	.editions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		justify-content: center;
		margin: 1rem auto;
	}
	[aria-current] {
		color: var(--fg-1);
		text-decoration: none;
		font-weight: 700;
	}
</style>
