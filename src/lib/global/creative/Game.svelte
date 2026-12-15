<script lang="ts">
	import { ui } from '$lib/i18n/ui';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { puzzles, fresh, play, knight, total, tile, type Board } from './game';
	export let id: string;
	const { width: n, goal } = puzzles[id];
	let board = fresh(id, 1);
	let history: Board[] = [];
	const colored = id === 'color-neighbors' || id === 'corner-tide';
	function select(i: number) {
		const next = play(board, i);
		if (next.moves !== board.moves) {
			history = [...history.slice(-199), board];
			if (board.moves === 0 || next.solved)
				trackToolsUsageEvent(id, next.solved ? 'solved' : 'start', { outcome: 'success' });
		}
		board = next;
	}
	function start(seed: number) {
		board = fresh(id, seed);
		history = [];
	}
	function locked(s: Board, i: number) {
		if (s.solved) return true;
		if (id === 'four-square' || id === 'color-neighbors') return !!s.fixed[i];
		if (id === 'hidden-stars') return s.fixed[i] >= 0;
		if (id === 'pair-garden') return s.fixed.includes(i);
		return false;
	}
	function active(s: Board, i: number) {
		if (id === 'lantern-grid' || id === 'garden-queens' || id === 'hidden-stars')
			return !!s.cells[i];
		if (id === 'knight-walk') return knight(i, s.marks);
		return s.marks.includes(i);
	}
</script>

<section class="paper">
	<p>{goal}</p>
	<div class="game" dir="ltr" style:--size={n + (id === 'row-balance' ? 1 : 0)}>
		{#each board.cells as value, i (i)}
			{@const symbol = tile(board, i)}
			<button
				class="tile"
				class:active={active(board, i)}
				class:gap={!value && (id === 'slide-nine' || id === 'river-crossing')}
				data-color={colored ? value : undefined}
				aria-label={'Cell ' + (i + 1) + ', ' + (symbol === '' ? 'empty' : symbol)}
				disabled={locked(board, i)}
				on:click={() => select(i)}>{symbol}</button
			>
			{#if id === 'row-balance' && i % 4 === 3}
				{@const index = Math.floor(i / 4)}
				<strong class:match={total(board, index) === board.fixed[index]}
					>{total(board, index)} / {board.fixed[index]}</strong
				>
			{/if}
		{/each}
		{#if id === 'row-balance'}
			{#each [4, 5, 6, 7] as index (index)}
				<strong class:match={total(board, index) === board.fixed[index]}
					>{total(board, index)} / {board.fixed[index]}</strong
				>
			{/each}
		{/if}
	</div>
	<div class="bar">
		<strong role="status" data-moves={board.moves} data-solved={board.solved}>
			{#if board.solved}Solved! ·
			{/if}
			Moves {board.moves}
			{#if id === 'number-race' && !board.solved}
				· Next {board.marks.length + 1}{/if}
			{#if id === 'hidden-stars'}
				· Stars {board.cells.filter(Boolean).length} / 5{/if}
			{#if board.message}
				· {board.message}{/if}
		</strong>
	</div>
	<div class="bar">
		<button
			data-undo
			disabled={!history.length}
			on:click={() => {
				board = history[history.length - 1];
				history = history.slice(0, -1);
			}}>Undo</button
		>
		<button data-reset on:click={() => start(board.seed)}>{$ui.reset}</button>
		{#if !['river-crossing', 'garden-queens', 'knight-walk'].includes(id)}
			<button data-next class="push go" on:click={() => start(board.seed + 1)}>{$ui.next}</button>
		{/if}
	</div>
	<small
		>Move history is kept in this tab for the last 200 moves. Reset starts the same board again.</small
	>
</section>

<style>
	.game {
		display: grid;
		grid-template-columns: repeat(var(--size), minmax(0, 1fr));
		margin: 1.6rem auto;
		gap: clamp(3px, 1vw, 8px);
		max-width: 26rem;
		text-align: center;
	}
	.game .tile {
		display: grid;
		place-content: center;
		aspect-ratio: 1;
		padding: 0;
		min-height: 0;
		min-width: 0;
		font-size: clamp(1rem, 5.5vw, 1.75rem);
		font-weight: 660;
		font-variant-numeric: tabular-nums;
		line-height: 1;
		border-radius: clamp(5px, 1.4vw, 14px);
		background: var(--bg-1);
		color: var(--fg-1);
		border: 1px solid var(--bg-3);
		box-shadow: 0 2px 0 var(--bg-3);
	}
	.game .tile:disabled {
		cursor: default;
		opacity: 1;
		filter: none;
		box-shadow: none;
		background: var(--bg-2);
		color: var(--fg-2);
	}
	.game .tile:not(:disabled):hover {
		outline: 2px solid var(--link);
	}
	.game .tile:focus-visible {
		outline: 3px solid var(--link);
		outline-offset: 1px;
	}
	.game .tile.active,
	.game .match {
		color: white;
		background: #09715f;
		border-color: #09715f;
	}
	.game .tile.gap {
		background: var(--bg-2);
		box-shadow: none;
		border-style: dashed;
	}
	.game .tile[data-color] {
		color: #102738;
	}
	.game .tile[data-color='0'] {
		color: inherit;
	}
	.game .tile[data-color='1'] {
		background: #83d2b7;
	}
	.game .tile[data-color='2'] {
		background: #fcce80;
	}
	.game .tile[data-color='3'] {
		background: #bca7ee;
	}
	.game .tile[data-color='4'] {
		background: #97c3f4;
	}
	.game .tile[data-color]:disabled {
		border: 3px solid #18384a;
	}
	.game strong {
		font-size: clamp(0.7rem, 2.8vw, 0.95rem);
		padding: 4px 0;
		display: grid;
		place-items: center;
		border-radius: 8px;
	}
	small {
		color: var(--fg-2);
	}
</style>
