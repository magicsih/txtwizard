import { describe, it, expect } from 'vitest';
import { creative } from '../creative';
import { frame, duotone, tones } from './photo';
import { PDFDocument } from 'pdf-lib';
import { processPdf } from './document';
import { puzzles, fresh, play } from './game';
import { fractions, clockTime, worksheet } from './learn';
import { controls, options } from './controls';

it('publishes 52 distinct tool pages and accepts all example options', () => {
	expect(new Set(creative.map((t) => t.href)).size).toBe(52);
	expect(
		['photos', 'documents', 'learn', 'puzzles'].map(
			(cat) => creative.filter((t) => t.category === cat).length
		)
	).toEqual([14, 15, 10, 13]);
	for (const t of creative) {
		if (t.category === 'puzzles') {
			expect(puzzles[t.id].goal.length).toBeGreaterThan(10);
			continue;
		}
		expect(controls[t.id].guide.length).toBeGreaterThan(20);
		expect(() =>
			options(
				t.id,
				controls[t.id].fields.map((f) => f[1])
			)
		).not.toThrow();
	}
});
describe('raster math', () => {
	it('fits non-square sources into the selected crop without stretching', () => {
		expect(frame(800, 600, 1)).toEqual([100, 0, 600, 600]);
		expect(frame(200, 400, 2)).toEqual([0, 150, 200, 100]);
	});
	it('interpolates darks and lights and ignores transparent pixels', () => {
		expect(duotone(255, [0, 0, 0], [10, 90, 100])).toEqual([10, 90, 100]);
		expect(tones(new Uint8ClampedArray([250, 4, 0, 255, 255, 255, 255, 0]))).toEqual(['#FA0400']);
	});
});
describe('document edits', () => {
	async function sample() {
		const doc = await PDFDocument.create();
		for (const n of [1, 2, 3]) doc.addPage([300, 450]).drawText('Sheet ' + n);
		return doc.save();
	}
	it('inserts a page and numbers without deleting originals', async () => {
		const bytes = await sample();
		const result = await processPdf('pdf-blanks', bytes, ['2']);
		expect((await PDFDocument.load(await result.blob.arrayBuffer())).getPageCount()).toBe(4);
		expect((await PDFDocument.load(bytes)).getPageCount()).toBe(3);
	});
	it('rejects empty and impossible selections', async () => {
		const bytes = await sample();
		await expect(processPdf('pdf-drop', bytes, ['1-3'])).rejects.toThrow();
		await expect(processPdf('pdf-repeat', bytes, ['4'])).rejects.toThrow();
	});
});
describe('lesson sheets', () => {
	it('computes reduced fractions, clock labels and reproducible worksheet rows', () => {
		expect(fractions(8, 12)).toBe('2/3');
		expect(clockTime(0)).toBe('12:00');
		expect(clockTime(745)).toBe('12:25');
		expect(worksheet(5, 2)).toEqual(worksheet(5, 2));
		expect(worksheet(5, 2)).not.toEqual(worksheet(5, 4));
	});
});
describe('puzzle boards', () => {
	it('starts each puzzle unsolved and counts legal moves', () => {
		for (const id of Object.keys(puzzles)) {
			const board = fresh(id, 1);
			expect(board.solved).toBe(false);
			expect(board.cells.length).toBe(id === 'river-crossing' ? 7 : puzzles[id].width ** 2);
			const next = play(board, puzzles[id].example(board));
			expect(next.moves, id).toBe(1);
		}
	});
	it('accepts a complete nonattacking queen arrangement', () => {
		let board = fresh('garden-queens', 1);
		for (const i of [1, 3, 5, 0, 2, 4].map((x, y) => y * 6 + x)) board = play(board, i);
		expect(board.solved).toBe(true);
	});
	it('completes the sequence and locks the finished board', () => {
		let board = fresh('number-race', 3);
		for (let i = 1; i <= 16; i++) board = play(board, board.cells.indexOf(i));
		expect(board.solved).toBe(true);
		expect(play(board, 0)).toEqual(board);
	});
});

describe('puzzle completion paths', () => {
	function complete(id: string, moves: number[]) {
		const initial = fresh(id, 1);
		const board = moves.reduce(play, initial);
		expect(initial.moves).toBe(0);
		expect(board.solved, id).toBe(true);
		expect(play(board, 0)).toBe(board);
	}
	it('solves the lamp grid, star clues and sum clues with valid marks', () => {
		complete('lantern-grid', [6, 23, 13, 16, 20, 18, 4]);
		complete('hidden-stars', [6, 23, 13, 16, 20]);
		complete('row-balance', [3, 5, 7, 8, 10, 12, 14, 15]);
	});
	it('respects fixed clues in digit and color boards', () => {
		for (const [id, order] of [
			['four-square', [4, 3, 2, 1]],
			['color-neighbors', [2, 3, 1]]
		] as const) {
			const s = fresh(id, 1);
			const width = puzzles[id].width;
			const moves = s.cells.flatMap((v, i) =>
				v ? [] : Array(order[((i % width) + Math.floor(i / width)) % order.length]).fill(i)
			);
			complete(id, moves);
			expect(play(s, s.cells.findIndex(Boolean))).toBe(s);
		}
	});
	it('solves the exchange, knight tour and tile boards', () => {
		complete('river-crossing', [2, 4, 5, 3, 1, 0, 2, 4, 6, 5, 3, 1, 2, 4, 3]);
		complete('slide-nine', [4, 1, 2, 5, 8, 7, 4, 3, 6, 7, 4, 1, 0, 3, 4, 1, 2, 5, 8]);
		const route = [
			1, 14, 9, 20, 3, 24, 19, 2, 15, 10, 13, 8, 25, 4, 21, 18, 23, 6, 11, 16, 7, 12, 17, 22, 5
		];
		complete(
			'knight-walk',
			Array.from({ length: 25 }, (_, i) => route.indexOf(i + 1))
		);
	});
	it('finds all pairs, builds a magic square and spreads a color', () => {
		const pairs = fresh('pair-garden', 1);
		complete(
			'pair-garden',
			pairs.cells.map((_, i) => i).sort((a, b) => pairs.cells[a] - pairs.cells[b])
		);
		let square = fresh('fifteen-square', 1);
		for (const [i, digit] of [8, 1, 6, 3, 5, 7, 4, 9, 2].entries()) {
			if (square.cells[i] !== digit) square = play(play(square, i), square.cells.indexOf(digit));
		}
		expect(square.solved).toBe(true);
		let tide = fresh('corner-tide', 1);
		for (let i = 0; i < 50 && !tide.solved; i++)
			tide = play(
				tide,
				tide.cells.findIndex((v) => v !== tide.cells[0])
			);
		expect(tide.solved).toBe(true);
	});
});
it('keeps letter paper and crop dimensions, page order and author metadata', async () => {
	const source = await PDFDocument.create();
	for (const w of [300, 360]) source.addPage([w, 450]).drawText('Hello');
	const bytes = await source.save();
	async function edit(id: string, args: string[]) {
		const { blob } = await processPdf(id, bytes, args);
		return PDFDocument.load(await blob.arrayBuffer());
	}
	expect((await edit('pdf-paper', ['Letter'])).getPage(0).getSize()).toEqual({
		width: 612,
		height: 792
	});
	expect((await edit('pdf-crop', ['10'])).getPage(0).getCropBox()).toEqual({
		x: 10,
		y: 10,
		width: 280,
		height: 430
	});
	expect((await edit('pdf-drop', ['1'])).getPage(0).getWidth()).toBe(360);
	expect((await edit('pdf-spreads', ['Right first'])).getPage(0).getCropBox().x).toBe(150);
	expect((await edit('pdf-info', ['Abstract', 'Alex'])).getAuthor()).toBe('Alex');
});
