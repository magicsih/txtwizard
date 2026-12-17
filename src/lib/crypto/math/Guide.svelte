<script lang="ts">
	import { packs, type Language } from '$lib/i18n/ui';
	import { messages } from '../address/messages';
	import { explain } from './guide';
	import { configs } from './math';
	export let slug: string;
	export let lang: Language;
	$: guide = explain(slug, lang);
	$: source = configs[slug].source;
</script>

<section class="math-guide">
	<h2>{packs[lang].guide}</h2>
	<p>{guide.how}</p>
	<h3>{guide.formula}</h3>
	<ul>
		{#each guide.lines as [formula, example] (formula)}
			<li>
				<bdi>{formula}</bdi>
				<small>{packs[lang].example}: <bdi dir="ltr">{example}</bdi></small>
			</li>
		{/each}
	</ul>
	<h3>{guide.caution}</h3>
	<p>{guide.note}</p>
	{#if source}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed external reference pages -->
		<a href={source} target="_blank" rel="noopener noreferrer">{messages[lang].sources}</a>
	{/if}
</section>

<style>
	p {
		max-width: 72ch;
		line-height: 1.6;
	}
	h3 {
		font-size: 1.06rem;
		margin: 1.25rem 0 0.4rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		margin-bottom: 0.75rem;
		line-height: 1.6;
	}
	small {
		display: block;
		color: var(--fg-2);
		font-size: 0.93rem;
	}
</style>
