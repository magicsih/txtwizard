<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { sudoku, words } from '$lib/tools/puzzles';
	import { dayKey, recent, match } from '$lib/tools/daily';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	let today = '',
		active = -1,
		notice = '',
		storage = true,
		finished = false,
		wins = 0;
	let board: number[] = [],
		found: number[] = [];
	let puzzle = sudoku(1),
		search = words(1);
	type RecordState = { board: number[]; found: number[]; finished: boolean };
	let history: Record<string, RecordState> = {};
	const prefix = 'txtwizard.daily.v1.';
	function persist(id: string) {
		history[today] = { board, found, finished };
		wins = Object.values(history).filter((r) => r.finished).length;
		try {
			localStorage.setItem(prefix + id, JSON.stringify(history));
		} catch {
			storage = false;
		}
	}
	function load(id: string, date: string) {
		if (!date) return;
		const seed = Number(date.replaceAll('-', ''));
		puzzle = sudoku(seed);
		search = words(seed);
		active = -1;
		notice = '';
		history = {};
		try {
			const records = JSON.parse(localStorage.getItem(prefix + id) ?? '{}');
			for (const key of Object.keys(records)) {
				const entry = records[key];
				if (
					recent(key, date) &&
					Array.isArray(entry?.board) &&
					entry.board.length === 81 &&
					Array.isArray(entry.found)
				)
					history[key] = entry;
			}
		} catch {
			storage = false;
		}
		const current = history[date];
		board = puzzle.board.map((n, i) => n || Number(current?.board[i]) || 0);
		found = search.entries.map((_, i) => i).filter((i) => current?.found.includes(i));
		finished =
			id === 'sudoku'
				? board.every((v, i) => v === puzzle.answer[i])
				: found.length === search.entries.length;
		persist(id);
	}
	onMount(() => {
		const update = () => (today = dayKey());
		update();
		const timer = setInterval(update, 1000);
		return () => clearInterval(timer);
	});
	$: load(data.id, today);
	function commit() {
		finished =
			data.id === 'sudoku'
				? board.every((v, i) => v === puzzle.answer[i])
				: found.length === search.entries.length;
		if (finished) {
			active = -1;
			notice = 'Solved! Come back tomorrow.';
			trackToolsUsageEvent(data.id, 'daily_complete');
		}
		persist(data.id);
	}
	function enter(n: number) {
		if (active < 0 || finished || puzzle.board[active]) return;
		board[active] = n;
		notice = n && n !== puzzle.answer[active] ? 'Try another digit.' : '';
		commit();
	}
	function pick(i: number) {
		if (finished) return;
		if (active < 0) {
			active = i;
			notice = 'Select the other end.';
			return;
		}
		const index = search.entries.findIndex((e) => match(active, i, e.path));
		active = -1;
		if (index < 0) {
			notice = 'No match. Try another pair.';
			return;
		}
		if (!found.includes(index)) found = [...found, index];
		notice = search.entries[index].word + ' found.';
		commit();
	}
	function hint() {
		if (finished) return;
		if (data.id === 'sudoku') {
			if (active < 0 || board[active] === puzzle.answer[active])
				active = board.findIndex((v, i) => v !== puzzle.answer[i]);
			enter(puzzle.answer[active]);
		} else {
			const entry = search.entries.find((_, i) => !found.includes(i));
			if (entry) {
				active = entry.path[0];
				notice = 'Find the last letter of ' + entry.word + '.';
			}
		}
	}
</script>

<SeoHead title={data.title + ' | TxtWizard'} description={data.description} path={data.href} />
<main class="workspace">
	<a href={resolve('/', {})} class="kicker">TxtWizard / Daily puzzles</a>
	<h1>{data.title}</h1>
	<p>{data.description} A new puzzle starts at midnight UTC.</p>
	{#if today}
		<div class="bar"><b>{today} UTC</b><span class="push">{wins} solved in 30 days</span></div>
		{#if data.id === 'sudoku'}
			<p>Fill each row, column and box with 1–9. Choose an empty cell and then a digit.</p>
			<div class="grid">
				{#each board as value, i (i)}
					<button
						disabled={!!puzzle.board[i] || finished}
						class:chosen={active === i}
						class:wrong={value && value !== puzzle.answer[i]}
						aria-label={'Row ' +
							(Math.floor(i / 9) + 1) +
							' column ' +
							((i % 9) + 1) +
							' ' +
							(value || 'blank')}
						on:click={() => {
							active = i;
							notice = '';
						}}>{value || ''}</button
					>
				{/each}
			</div>
			<div class="grid keys">
				{#each Array(9).keys() as i (i)}<button
						disabled={active < 0 || finished}
						on:click={() => enter(i + 1)}>{i + 1}</button
					>{/each}
			</div>
		{:else}
			<p>Choose the first and last letters of a word. Look across, down and diagonally.</p>
			<div class="grid letters">
				{#each search.board as c, i (i)}
					<button
						disabled={finished}
						class:chosen={i === active}
						class:found={found.some((n) => search.entries[n].path.includes(i))}
						on:click={() => pick(i)}>{c}</button
					>
				{/each}
			</div>
			<div class="bar">
				{#each search.entries as e, i (e.word)}<span class:done={found.includes(i)}>{e.word}</span
					>{/each}
			</div>
		{/if}
		<div class="bar">
			{#if data.id === 'sudoku'}<button disabled={finished || active < 0} on:click={() => enter(0)}
					>Erase</button
				>{/if}
			<button disabled={finished} on:click={hint}>Hint</button>
			<strong role="status">{notice || (finished ? 'Solved! Come back tomorrow.' : '')}</strong>
		</div>
		<p>
			{storage
				? 'Progress is kept in this browser for up to 30 days.'
				: 'Storage is unavailable. You can finish this puzzle in this tab.'}
		</p>
	{:else}<p>Preparing today’s grid…</p>{/if}
	<a href={resolve('/play/[tool]', { tool: data.id === 'sudoku' ? 'words' : 'sudoku' })}
		>{data.id === 'sudoku' ? 'Daily word search' : 'Daily Sudoku'}</a
	>
	<p>
		Prefer pencil and paper? <a href={resolve('/print/[tool]', { tool: data.id })}
			>Print a practice puzzle.</a
		>
	</p>
	<AdUnit placement="toolResult" />
</main>

<style>
	.workspace ~ :global(.sticky-footer) {
		position: static;
	}
	.workspace {
		max-width: 34rem;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		border: 2px solid var(--fg-1);
	}
	.grid button {
		min-height: 0;
		aspect-ratio: 1;
		border-radius: 0;
		font-size: clamp(0.9rem, 4vw, 1.4rem);
		padding: 0;
		color: var(--link);
	}
	.grid button:disabled {
		background: var(--bg-2);
		color: var(--fg-1);
		opacity: 1;
	}
	.grid:not(.letters, .keys) button:nth-child(3n):not(:nth-child(9n)) {
		border-right: 2px solid var(--fg-1);
	}
	.grid:not(.letters, .keys) button:nth-child(n + 19):nth-child(-n + 27),
	.grid:not(.letters, .keys) button:nth-child(n + 46):nth-child(-n + 54) {
		border-bottom: 2px solid var(--fg-1);
	}
	.keys {
		border: none;
		gap: 2px;
		margin: 1rem 0;
	}
	.letters {
		grid-template-columns: repeat(10, minmax(0, 1fr));
	}
	.grid .found,
	.grid .found:disabled {
		background: var(--surface-highlight);
		color: var(--surface-highlight-text);
	}
	.grid .chosen {
		background: var(--link);
		color: var(--button-text);
		outline: 2px solid var(--fg-1);
		z-index: 1;
	}
	.grid .wrong {
		text-decoration: line-through;
		color: var(--danger-text);
	}
	.done {
		text-decoration: line-through;
	}
</style>
