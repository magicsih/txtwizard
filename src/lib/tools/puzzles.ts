export function random(seed: number) {
	let state = seed >>> 0;
	return () => {
		state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
		return state / 4294967296;
	};
}
export function shuffle<T>(list: T[], rng: () => number) {
	const copy = [...list];
	for (let i = list.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
const cells = Array.from({ length: 81 }, (_, i) => i);
const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const box = (i: number) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3);
const peers = cells.map((i) =>
	cells.filter(
		(j) => i % 9 === j % 9 || Math.floor(i / 9) === Math.floor(j / 9) || box(i) === box(j)
	)
);
// Count only until a second solution disproves uniqueness.
export function solutions(board: number[]): number {
	let index = -1,
		candidates = digits;
	for (const i of cells)
		if (!board[i]) {
			const seen = new Set(peers[i].map((p) => board[p]));
			const choices = digits.filter((d) => !seen.has(d));
			if (!choices.length) return 0;
			if (index < 0 || choices.length < candidates.length) {
				index = i;
				candidates = choices;
			}
			if (choices.length === 1) break;
		}
	if (index < 0) return 1;
	let n = 0;
	for (const d of candidates) {
		board[index] = d;
		n += solutions(board);
		board[index] = 0;
		if (n >= 2) break;
	}
	return n;
}
export function sudoku(seed: number) {
	const rng = random(seed);
	const order = () =>
		shuffle([0, 1, 2], rng).flatMap((group) => shuffle([0, 1, 2], rng).map((i) => group * 3 + i));
	const rows = order(),
		cols = order(),
		symbols = shuffle(digits, rng);
	const answer = rows.flatMap((row) =>
		cols.map((col) => symbols[(row * 3 + Math.floor(row / 3) + col) % 9])
	);
	const board = [...answer];
	let blanks = 0;
	for (const i of shuffle(cells, rng)) {
		board[i] = 0;
		if (solutions(board) === 1) blanks++;
		else board[i] = answer[i];
		if (blanks === 40) break;
	}
	return { board, answer };
}
const bank =
	'RIVER ORBIT FOREST PIANO FROST COMET SAIL CLOUD TIGER MANGO OCEAN WIND EARTH PEARL CEDAR MAPLE STONE LIGHT BIRD CORAL DAWN FLAME LEMON FERN'.split(
		' '
	);
export function words(seed: number) {
	const rng = random(seed);
	const board = Array<string>(100).fill('');
	const entries = shuffle(bank, rng)
		.slice(0, 8)
		.map((word) => {
			for (const start of shuffle(
				Array.from({ length: 100 }, (_, i) => i),
				rng
			)) {
				for (const [dr, dc] of shuffle(
					[
						[0, 1],
						[1, 0],
						[1, 1],
						[1, -1]
					],
					rng
				)) {
					const x = (start % 10) + dc * (word.length - 1),
						y = Math.floor(start / 10) + dr * (word.length - 1);
					if (x < 0 || x >= 10 || y >= 10) continue;
					const path = Array.from(word, (_, i) => start + i * (dr * 10 + dc));
					if (path.some((p, i) => board[p] && board[p] !== word[i])) continue;
					path.forEach((p, i) => (board[p] = word[i]));
					return { word, path };
				}
			}
			throw Error('no placement');
		});
	return {
		board: board.map((c) => c || String.fromCharCode(65 + Math.floor(rng() * 26))),
		entries
	};
}
