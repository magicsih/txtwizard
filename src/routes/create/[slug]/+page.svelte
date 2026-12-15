<script lang="ts">
	import { onMount } from 'svelte';
	let ready = false;
	onMount(() => {
		ready = true;
	});
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { creative } from '$lib/global/creative';
	import { controls } from '$lib/global/creative/controls';
	import { puzzles, fresh } from '$lib/global/creative/game';
	import Game from '$lib/global/creative/Game.svelte';
	import Learn from '$lib/global/creative/Learn.svelte';
	import Media from '$lib/global/creative/Media.svelte';
	import { ui } from '$lib/i18n/ui';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	$: related = creative.filter((t) => t.id !== data.id && t.group === data.group);
</script>

<SeoHead title={data.title + ' | TxtWizard'} description={data.description} path={data.href} />
<main class="workspace creative" data-ready={ready} class:lesson={data.category === 'learn'}>
	{#key data.id}
		<header class="screen">
			<a class="kicker" href={resolve('/', {})}>TxtWizard</a> / {data.group}
			<h1>{data.title}</h1>
			<p>{data.description}</p>
		</header>
		{#if data.category === 'learn'}
			<Learn id={data.id} title={data.title} />
		{:else if data.category === 'puzzles'}
			<Game id={data.id} />
		{:else}
			<Media id={data.id} photos={data.category === 'photos'} />
		{/if}
		<div class="screen">
			{#if data.category !== 'puzzles'}
				<h2>{$ui.guide}</h2>
				<p>{controls[data.id].guide}</p>
			{:else}
				<details>
					<summary>{$ui.example}</summary>
					<p>
						On the first board, try cell {puzzles[data.id].example(fresh(data.id, 1)) + 1}. Count
						from the upper left, one row at a time. Use Undo to try another move.
					</p>
				</details>
			{/if}
			<AdUnit placement="toolResult" />
			<h2>{$ui.related}</h2>
			<div class="bar">
				{#each related as tool (tool.id)}
					<a href={resolve('/create/[slug]', { slug: tool.id })}>{tool.title}</a>
				{/each}
			</div>
		</div>
	{/key}
</main>

<style>
	.creative ~ :global(.sticky-footer) {
		position: static;
	}
	.creative h1 {
		font-weight: 720;
		color: var(--fg-1);
	}
	summary {
		cursor: pointer;
		color: var(--link);
	}
	@media print {
		:global(body:has(.creative.lesson)) {
			margin: 0 !important;
			padding: 0 !important;
			background: white !important;
			min-height: 0 !important;
		}
		:global(body:has(.creative.lesson) :is(nav, footer, iframe, ins)),
		.lesson .screen {
			display: none !important;
		}
		.lesson {
			margin: 0 !important;
			padding: 0 !important;
			max-width: none;
		}
	}
</style>
