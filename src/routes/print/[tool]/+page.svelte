<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { printable } from '$lib/tools/catalog';
	import { sudoku, words, shuffle, random } from '$lib/tools/puzzles';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	let seed = 1,
		answers = false,
		month = '2026-12',
		paper = 'A4',
		tasks = 'Buy groceries\nCall the dentist\nWater plants',
		practice = 'Hello';
	const week = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	onMount(() => {
		month = new Date().toISOString().slice(0, 7);
		seed = Math.floor(Date.now() / 1000);
	});
	$: if (data.id) answers = false;
	$: game = sudoku(seed);
	$: search = words(seed);
	$: bingo = Array.from({ length: 5 }, (_, col) =>
		shuffle(
			Array.from({ length: 15 }, (_, i) => i + col * 15 + 1),
			random(seed + col)
		).slice(0, 5)
	);
	$: numbers = shuffle(
		Array.from({ length: 50 }, (_, i) => i),
		random(seed)
	);
	$: first = new Date(month + '-01T00:00:00Z');
	$: count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
	$: valid =
		(data.id !== 'calendar' ||
			(/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && first.getUTCFullYear() >= 1000)) &&
		(data.id !== 'handwriting' || !!practice.trim()) &&
		(data.id !== 'checklist' ||
			(tasks.trim() !== '' &&
				tasks.split('\n').length <= 16 &&
				tasks.split('\n').every((t) => Array.from(t).length <= 30)));
	function printSheet() {
		trackToolsUsageEvent(data.id, 'print_dialog', { answers: Number(answers) });
		window.print();
	}
</script>

<svelte:head>
	{#if paper === 'A4'}<style>
			@page {
				size: A4 portrait;
				margin: 12mm;
			}
		</style>{:else}<style>
			@page {
				size: letter portrait;
				margin: 12mm;
			}
		</style>{/if}
</svelte:head>
<SeoHead
	title={data.title + ' Generator | TxtWizard'}
	path={data.href}
	description={data.description}
/>
<main class="workspace">
	<section class="controls">
		<a href={resolve('/', {})} class="kicker">TxtWizard / Printables</a>
		<h1>{data.title}</h1>
		<p>{data.description}</p>
		{#if data.id === 'checklist'}<label
				>Tasks · Up to 16 lines of 30 characters<textarea rows="4" bind:value={tasks}
				></textarea></label
			>{/if}
		<div class="bar">
			<label
				>Paper <select bind:value={paper}><option>A4</option><option>Letter</option></select></label
			>
			{#if data.id === 'calendar'}<label>Month <input type="month" bind:value={month} /></label
				>{/if}
			{#if data.id === 'handwriting'}<label
					>Word <input maxlength="8" bind:value={practice} /></label
				>{/if}
			{#if ['sudoku', 'words', 'math', 'bingo'].includes(data.id)}
				<button
					on:click={() => {
						seed++;
						answers = false;
					}}>New sheet</button
				>
				{#if data.id !== 'bingo'}<button
						aria-pressed={answers}
						on:click={() => (answers = !answers)}
						>{answers ? 'Show worksheet' : 'Show answers'}</button
					>{/if}
			{/if}
			<button class="go push" disabled={!valid} on:click={printSheet}>Print / Save PDF</button>
		</div>
		<p>Use the matching paper size, 100% scale and no browser headers or footers.</p>
	</section>
	{#if valid}
		<section class="sheet">
			<h2>{data.title} {data.id === 'calendar' ? month : ''} {answers ? '· Answers' : ''}</h2>
			{#if data.id === 'sudoku'}
				<div class="grid sudoku">
					{#each game.board as cell, i (i)}<span class:blank={!cell}
							>{cell || (answers ? game.answer[i] : '')}</span
						>{/each}
				</div>
			{:else if data.id === 'words'}
				<div class="grid letters">
					{#each search.board as cell, i (i)}<span
							class:marked={answers && search.entries.some((e) => e.path.includes(i))}>{cell}</span
						>{/each}
				</div>
				<p>{search.entries.map((e) => e.word).join(' · ')}</p>
			{:else if data.id === 'bingo'}
				<div class="grid bingo">
					{#each 'BINGO'.split('') as c (c)}<span>{c}</span
						>{/each}{#each Array(25).keys() as i (i)}<span
							>{i === 12 ? '★' : bingo[i % 5][Math.floor(i / 5)]}</span
						>{/each}
				</div>
			{:else if data.id === 'math'}
				<div class="sums">
					{#each Array(20).keys() as i (i)}<div>
							{numbers[i]} + {numbers[i + 20]} = {answers ? numbers[i] + numbers[i + 20] : '___'}
						</div>{/each}
				</div>
			{:else if data.id === 'calendar'}
				<div class="grid calendar">
					{#each week as day (day)}<span>{day.slice(0, 3)}</span>{/each}
					{#each Array(42).keys() as i (i)}{@const day = i - first.getUTCDay() + 1}<span
							>{day > 0 && day <= count ? day : ''}</span
						>{/each}
				</div>
			{:else if data.id === 'planner'}
				{#each week as day (day)}<div class="day">{day}</div>{/each}
			{:else if data.id === 'checklist'}
				{#each tasks.split('\n') as task, i (i)}<div class="task">□ {task}</div>{/each}
			{:else if data.id === 'handwriting'}
				{#each Array(9).keys() as i (i)}<div class="practice">{practice}</div>{/each}
			{:else if data.id === 'graph'}
				<svg role="img" aria-label="5 mm grid" viewBox="0 0 170 210" width="170mm" height="210mm"
					><defs
						><pattern id="squares" width="5" height="5" patternUnits="userSpaceOnUse"
							><path d="M5 0H0V5" fill="none" stroke="currentColor" stroke-width=".25" /></pattern
						></defs
					><rect
						width="170"
						height="210"
						fill="url(#squares)"
						stroke="currentColor"
						stroke-width=".25"
					/></svg
				>
			{:else}
				{#each Array(23).keys() as i (i)}<div class="rule"></div>{/each}
			{/if}
		</section>
	{:else}<p role="alert">Check your entry and the length limits above.</p>{/if}
	<div class="controls">
		<AdUnit placement="toolResult" />
		<div class="bar">
			{#each printable.filter((x) => x.id !== data.id) as x (x.id)}<a
					href={resolve('/print/[tool]', { tool: x.id })}>{x.title}</a
				>{/each}
		</div>
	</div>
</main>

<style>
	.sheet {
		max-width: 170mm;
		margin: 1rem auto;
		background: white;
		color: #182334;
		border: 1px solid #bbb;
		border-radius: 0.6rem;
		padding: clamp(0.4rem, 3vw, 1.4rem);
	}
	.sheet h2 {
		margin: 0 0 6mm;
		font-size: 17pt;
	}
	.grid,
	.sums {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
	}
	.grid span {
		aspect-ratio: 1;
		display: grid;
		place-items: center;
		outline: 1px solid;
		font-size: clamp(0.9rem, 4vw, 1.6rem);
	}
	.sudoku span:nth-child(3n) {
		border-right: 2px solid;
	}
	.sudoku span:nth-child(n + 19):nth-child(-n + 27),
	.sudoku span:nth-child(n + 46):nth-child(-n + 54) {
		border-bottom: 2px solid;
	}
	.blank {
		color: #43587b;
	}
	.letters {
		grid-template-columns: repeat(10, 1fr);
	}
	.marked {
		font-weight: bold;
		text-decoration: underline;
		box-shadow: inset 0 0 0 2px;
	}
	.calendar {
		grid-template-columns: repeat(7, 1fr);
	}
	.calendar span {
		font-size: clamp(0.64rem, 2.4vw, 1rem);
		place-items: start;
		padding: 3px;
	}
	.calendar span:nth-child(-n + 7) {
		aspect-ratio: auto;
		justify-items: center;
	}
	.bingo {
		grid-template-columns: repeat(5, 1fr);
	}
	.sums {
		grid-template-columns: repeat(2, 1fr);
		font-size: clamp(0.9rem, 3vw, 1.3rem);
		line-height: 18mm;
	}
	.rule,
	.day,
	.practice,
	.task {
		border-bottom: 1px solid #888;
		height: 9mm;
	}
	.day {
		height: 28mm;
	}
	.task {
		height: 12mm;
		font-size: 10pt;
		line-height: 12mm;
	}
	.practice {
		height: 22mm;
		font: 28pt/22mm cursive;
		color: #aaa;
	}
	svg {
		max-width: 100%;
		height: auto;
	}
	@media screen {
		.controls label {
			display: block;
			min-width: min(100%, 8rem);
			word-break: normal;
			overflow-wrap: normal;
		}
		.controls select,
		.controls input,
		.controls textarea {
			display: block;
			margin-top: 0.35rem;
		}
		.task {
			min-height: 12mm;
			height: auto;
			line-height: 1.5;
			padding: 0.45rem 0;
			word-break: break-all;
		}
	}
	@media print {
		:global(body:has(.sheet)) {
			margin: 0 !important;
			padding: 0 !important;
			background: white !important;
		}
		:global(body:has(.sheet) nav),
		:global(body:has(.sheet) footer),
		:global(body:has(.sheet) iframe),
		:global(body:has(.sheet) ins),
		.controls {
			display: none !important;
		}
		.workspace,
		.sheet {
			padding: 0 !important;
			border: none;
			margin: 0 auto !important;
		}
		.sheet {
			width: 170mm;
			break-inside: avoid;
		}
	}
</style>
