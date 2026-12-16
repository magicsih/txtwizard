<script lang="ts">
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import { packs, type Language } from '../i18n/ui';
	import '../tools/tool.css';
	import { groups, sectionOf, type Slug, cryptoTool } from './catalog';
	import { addressDescription } from './address/copy';
	import { mathDescription } from './math/copy';
	import Address from './address/Address.svelte';
	import Calculator from './math/Calculator.svelte';
	import Learn from './Learn.svelte';
	import History from './History.svelte';
	import Related from './Related.svelte';
	import lessons from './lessons.json';
	export let slug: Slug;
	export let lang: Language;
	$: tool = cryptoTool(slug, lang);
	$: section = sectionOf(slug);
	$: math = section === 'fees' || section === 'scenarios';
	$: guide = slug === 'quantum-security-guide';
	$: educational = guide || slug === 'post-quantum-algorithms';
	$: description = educational
		? lessons[lang][guide ? 'intro' : 'comparison']
		: math
			? mathDescription(slug, lang)
			: addressDescription(slug, lang);
	$: related = groups[section].filter((t) => t !== slug);
</script>

<SeoHead title={tool.title + ' | TxtWizard'} {description} path={tool.href} />
<main class="workspace" {lang}>
	<div class="trail">
		<a href={resolve('/[category]', { category: 'crypto' })}>{packs[lang].crypto}</a><span
			aria-hidden="true">{lang === 'ar' ? '‹' : '›'}</span
		>{tool.description}
	</div>
	<h1>{tool.title}</h1>
	<p>{description}</p>
	{#if educational}
		<Learn {guide} {lang} />
	{:else if math}
		<Calculator {slug} {lang} />
	{:else}
		<Address {slug} {lang} let:network let:address>
			{#key network + address}
				<History {network} {address} {lang} />
			{/key}
		</Address>
	{/if}
	<Related {lang} tools={related} />
</main>

<style>
	.trail {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.6rem;
		font-size: 0.94rem;
		font-weight: 600;
	}
	.trail a {
		color: var(--link);
	}
	p {
		max-width: 72ch;
		line-height: 1.6;
	}
</style>
