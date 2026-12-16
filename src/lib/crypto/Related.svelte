<script lang="ts">
	import { resolve } from '$app/paths';
	import { packs, type Language } from '../i18n/ui';
	import { cryptoTool, type Slug } from './catalog';
	export let tools: readonly Slug[];
	export let lang: Language;
</script>

<nav aria-label={packs[lang].related}>
	<h2>{packs[lang].related}</h2>
	<div>
		{#each tools as tool (tool)}
			{@const link = cryptoTool(tool, lang)}
			<a href={resolve(link.href as import('$app/types').Pathname, {})}
				>{link.title}<span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span></a
			>
		{/each}
	</div>
</nav>

<style>
	nav {
		margin-block: 2rem;
	}
	h2 {
		font-size: 1.2rem;
	}
	div {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: 0.7rem;
	}
	a {
		border: 1px solid var(--bg-3);
		background: var(--surface-card);
		color: var(--link);
		text-decoration: none;
		border-radius: 0.7rem;
		display: flex;
		gap: 1rem;
		align-items: center;
		justify-content: space-between;
		padding: 1rem;
		font-weight: 600;
		overflow-wrap: anywhere;
	}
	a:hover {
		border-color: var(--link);
	}
</style>
