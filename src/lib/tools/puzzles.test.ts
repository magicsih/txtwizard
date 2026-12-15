import { it, expect } from 'vitest';
import { sudoku, solutions, words } from './puzzles';
it('reproducible and uniquely solvable', () => {
	for (let seed = 1; seed < 9; seed++) {
		const game = sudoku(seed);
		expect(game).toEqual(sudoku(seed));
		expect(solutions(game.board)).toBe(1);
		expect(game.board.filter((x) => !x).length).toBeGreaterThan(34);
		for (let i = 0; i < 9; i++) expect(new Set(game.answer.slice(i * 9, i * 9 + 9)).size).toBe(9);
	}
});
it('places every word in a straight line', () => {
	const game = words(870);
	expect(game.entries.length).toBe(8);
	for (const { word, path } of game.entries)
		expect(path.map((i) => game.board[i]).join('')).toBe(word);
});
