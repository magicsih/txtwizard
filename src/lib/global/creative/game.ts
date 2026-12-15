export type Board = {
	id: string;
	seed: number;
	cells: number[];
	fixed: number[];
	marks: number[];
	moves: number;
	solved: boolean;
	message: string;
};
type Puzzle = { width: number; goal: string; example: (state: Board) => number };
function rules(width: number, goal: string, example: Puzzle['example'] = () => 0): Puzzle {
	return { width, goal, example };
}
export const puzzles: Record<string, Puzzle> = {
	'lantern-grid': rules(
		5,
		'Select a lantern to flip it and its immediate neighbors above, below, left and right. Leave every lantern dark. Flipping the same light twice cancels the move.'
	),
	'garden-queens': rules(
		6,
		'Select an empty square to plant a queen. Queens need separate rows, columns and diagonals. Select one again to remove it. The dots show threatened squares.'
	),
	'four-square': rules(
		4,
		'Tap each open tile to cycle through digits 1 to 4 and blank. Every row and column must contain each digit once. Shaded tiles are fixed.',
		(s) => s.cells.indexOf(0)
	),
	'row-balance': rules(
		4,
		'Select or clear numbers. Each row total must match the target on its right, and each column total must match the target below.'
	),
	'color-neighbors': rules(
		5,
		'Cycle open cells through three colors marked A, B and C. Fill the whole board without touching equal colors along an edge. Diagonal matches are allowed.',
		(s) => s.cells.indexOf(0)
	),
	'fifteen-square': rules(
		3,
		'Pick two cells to swap the digits. Every row, column and diagonal needs to add up to fifteen. Try putting 5 in the center.'
	),
	'hidden-stars': rules(
		5,
		'Place five stars in unnumbered cells. Each number tells how many stars belong in its eight surrounding cells, including diagonals. Tap a star again to clear it.',
		(s) => s.fixed.findIndex((v) => v < 0)
	),
	'number-race': rules(
		4,
		'Tap the numbers in order from 1 to 16. Correct choices fill in as you go. Try to finish with no wrong turns.',
		(s) => s.cells.indexOf(1)
	),
	'pair-garden': rules(
		4,
		'Turn over two cards at a time. Equal shapes stay visible. After a mismatch select another card to continue.'
	),
	'knight-walk': rules(
		5,
		'Begin in any corner. Move two squares in one direction and one across to a highlighted tile. Visit each square once. Undo a dead end.'
	),
	'slide-nine': rules(
		3,
		'Select a tile touching the gap to slide it. Finish with 1 through 8 in reading order and the empty space at bottom right.',
		(s) => neighbors(s.cells.indexOf(0), 3)[0]
	),
	'corner-tide': rules(
		6,
		'Select a new color anywhere on the board. The connected area containing the top left cell takes that color and absorbs matching neighbors. Cover all 36 cells.',
		(s) => s.cells.findIndex((n) => n !== s.cells[0])
	),
	'river-crossing': rules(
		7,
		'Exchange the two groups. Each arrow can move one place forward into the gap, or jump over a single opposing arrow to reach it. Undo a move if the path closes.',
		() => 2
	)
};
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
export function neighbors(i: number, n: number, diagonal = false) {
	return seq(n * n).filter((j) => {
		const x = Math.abs((j % n) - (i % n)),
			y = Math.abs(Math.floor(j / n) - Math.floor(i / n));
		return diagonal ? Math.max(x, y) === 1 : x + y === 1;
	});
}
export function threatened(i: number, cells: number[]) {
	return cells.some(
		(v, j) =>
			v &&
			i !== j &&
			(i % 6 === j % 6 ||
				Math.floor(i / 6) === Math.floor(j / 6) ||
				Math.abs((i % 6) - (j % 6)) === Math.abs(Math.floor(i / 6) - Math.floor(j / 6)))
	);
}
export function knight(i: number, marks: number[]) {
	if (!marks.length) return [0, 4, 20, 24].includes(i);
	const last = marks[marks.length - 1];
	return (
		!marks.includes(i) &&
		Math.abs((last % 5) - (i % 5)) * Math.abs(Math.floor(last / 5) - Math.floor(i / 5)) === 2
	);
}
function swap(list: number[], i: number, j: number) {
	[list[i], list[j]] = [list[j], list[i]];
}
export function fresh(id: string, seed: number): Board {
	let state = seed;
	function random(limit: number) {
		state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
		return Math.floor((state * limit) / 4294967296);
	}
	function shuffle(a: number[]) {
		for (let i = a.length - 1; i > 0; i--) swap(a, i, random(i + 1));
		return a;
	}
	const n = puzzles[id].width;
	let cells = seq(n * n).fill(0),
		fixed: number[] = [];
	if (id === 'lantern-grid') {
		for (const i of shuffle(seq(25)).slice(0, 7))
			for (const j of [i, ...neighbors(i, n)]) cells[j] ^= 1;
		if (!cells.includes(1)) for (const i of [0, 1, n]) cells[i] = 1;
	} else if (id === 'four-square' || id === 'color-neighbors') {
		const k = id === 'four-square' ? 4 : 3;
		const digits = shuffle(seq(k).map((i) => i + 1));
		for (const i of shuffle(seq(n * n)).slice(0, 7))
			cells[i] = digits[((i % n) + Math.floor(i / n)) % k];
		fixed = [...cells];
	} else if (id === 'row-balance') {
		cells = cells.map(() => 1 + random(9));
		const choices = shuffle(seq(16)).slice(0, 8);
		fixed = seq(8).map((index) =>
			choices.reduce((sum, i) => sum + (line(i, index) ? cells[i] : 0), 0)
		);
	} else if (id === 'hidden-stars') {
		const stars = shuffle(seq(25)).slice(0, 5);
		const blanks = [...stars, ...shuffle(seq(25).filter((i) => !stars.includes(i))).slice(0, 7)];
		fixed = seq(25).map((i) =>
			blanks.includes(i) ? -1 : neighbors(i, 5, true).filter((j) => stars.includes(j)).length
		);
	} else if (id === 'number-race' || id === 'fifteen-square') {
		cells = shuffle(cells.map((_, i) => i + 1));
		if (id === 'fifteen-square' && magic(cells)) swap(cells, 0, 1);
	} else if (id === 'pair-garden') cells = shuffle([...seq(8), ...seq(8)]);
	else if (id === 'slide-nine') {
		cells = [1, 2, 3, 4, 5, 6, 7, 8, 0];
		let last = -1;
		for (let i = 0; i < 21; i++) {
			const gap = cells.indexOf(0);
			const moves = neighbors(gap, 3).filter((j) => j !== last);
			swap(cells, gap, moves[random(moves.length)]);
			last = gap;
		}
	} else if (id === 'corner-tide') {
		cells = cells.map(() => random(4) + 1);
		if (cells.every((c) => c === cells[0])) cells[1] = (cells[0] % 4) + 1;
	} else if (id === 'river-crossing') cells = [1, 1, 1, 0, -1, -1, -1];
	return { id, seed, cells, fixed, marks: [], moves: 0, solved: false, message: '' };
}
function line(i: number, index: number) {
	return index < 4 ? Math.floor(i / 4) === index : i % 4 === index - 4;
}
export function total(s: Board, index: number) {
	return s.marks.reduce((sum, i) => sum + (line(i, index) ? s.cells[i] : 0), 0);
}
function magic(c: number[]) {
	return [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6]
	].every(([i, j, k]) => c[i] + c[j] + c[k] === 15);
}
export function play(previous: Board, i: number): Board {
	if (previous.solved || i < 0 || i >= previous.cells.length) return previous;
	const s = { ...previous, cells: [...previous.cells], marks: [...previous.marks], message: '' };
	const { cells: c, marks: m, fixed: f, id } = s;
	const n = puzzles[id].width;
	const invalid = (message: string) => ({ ...previous, message });
	switch (id) {
		case 'lantern-grid':
			for (const j of [i, ...neighbors(i, n)]) c[j] ^= 1;
			s.solved = !c.includes(1);
			break;
		case 'garden-queens':
			if (!c[i] && threatened(i, c)) return invalid('That square is threatened.');
			c[i] ^= 1;
			s.solved = c.filter(Boolean).length === 6;
			break;
		case 'four-square':
		case 'color-neighbors': {
			if (f[i]) return previous;
			const latin = id === 'four-square';
			c[i] = (c[i] + 1) % (latin ? 5 : 4);
			const conflict = c.some(
				(v, j) =>
					v &&
					(latin
						? c.some(
								(other, k) =>
									j !== k &&
									other === v &&
									(j % n === k % n || Math.floor(j / n) === Math.floor(k / n))
							)
						: neighbors(j, n).some((k) => c[k] === v))
			);
			if (conflict)
				s.message = latin
					? 'A row or column has a repeated digit.'
					: 'Two neighbors have the same letter.';
			s.solved = !conflict && !c.includes(0);
			break;
		}
		case 'row-balance':
			if (m.includes(i)) m.splice(m.indexOf(i), 1);
			else m.push(i);
			s.solved = f.every((v, j) => total(s, j) === v);
			break;
		case 'fifteen-square':
			if (m.length) {
				swap(c, i, m.pop()!);
				s.solved = magic(c);
			} else m.push(i);
			break;
		case 'hidden-stars':
			if (f[i] >= 0) return previous;
			if (!c[i] && c.filter(Boolean).length >= 5)
				return invalid('Remove a star before placing another.');
			c[i] ^= 1;
			s.solved =
				c.filter(Boolean).length === 5 &&
				f.every((v, j) => v < 0 || neighbors(j, n, true).filter((k) => c[k]).length === v);
			if (!s.solved && c.filter(Boolean).length === 5) s.message = 'Check the clues again.';
			break;
		case 'number-race':
			if (c[i] !== m.length + 1) return invalid('Find ' + (m.length + 1) + ' next.');
			m.push(i);
			s.solved = m.length === 16;
			break;
		case 'pair-garden':
			if (f.includes(i)) return previous;
			if (m.length === 2) m.length = 0;
			if (m.includes(i)) return previous;
			m.push(i);
			if (m.length === 2 && c[m[0]] === c[m[1]]) {
				s.fixed = [...f, ...m];
				m.length = 0;
				s.solved = s.fixed.length === 16;
			}
			break;
		case 'knight-walk':
			if (!knight(i, m))
				return invalid(m.length ? 'Choose a marked square.' : 'Start from a corner.');
			m.push(i);
			c[i] = m.length;
			s.solved = m.length === 25;
			if (!s.solved && !c.some((_, j) => knight(j, m)))
				s.message = 'No legal moves. Undo to try another path.';
			break;
		case 'slide-nine': {
			const gap = c.indexOf(0);
			if (!neighbors(i, n).includes(gap)) return invalid('Move a tile touching the gap.');
			swap(c, i, gap);
			s.solved = c.every((v, j) => v === (j + 1) % 9);
			break;
		}
		case 'corner-tide': {
			const old = c[0],
				next = c[i];
			if (old === next) return invalid('Choose a different color.');
			const queue = [0];
			while (queue.length) {
				const j = queue.pop()!;
				if (c[j] !== old) continue;
				c[j] = next;
				queue.push(...neighbors(j, n));
			}
			s.solved = c.every((v) => v === next);
			break;
		}
		case 'river-crossing': {
			const gap = c.indexOf(0);
			if (!c[i] || !(i + c[i] === gap || (i + c[i] * 2 === gap && c[i + c[i]] === -c[i])))
				return invalid('Step forward or jump over the opposite arrow.');
			swap(c, i, gap);
			s.solved = c.join(',') === '-1,-1,-1,0,1,1,1';
			break;
		}
	}
	s.moves++;
	return s;
}
export function tile(s: Board, i: number) {
	const { id, cells: c, marks: m, fixed: f } = s;
	const v = c[i];
	switch (id) {
		case 'lantern-grid':
			return v ? '☀' : '·';
		case 'garden-queens':
			return v ? '♛' : threatened(i, c) ? '·' : '';
		case 'pair-garden':
			return m.includes(i) || f.includes(i) ? '●▲◆★+◐■✿'[v] : '?';
		case 'knight-walk':
			return v || (knight(i, m) ? '◇' : '');
		case 'hidden-stars':
			return f[i] >= 0 ? f[i] : v ? '★' : '';
		case 'corner-tide':
		case 'color-neighbors':
			return v ? 'ABCD'[v - 1] : '';
		case 'river-crossing':
			return v === 1 ? '→' : v === -1 ? '←' : '';
		default:
			return v || '';
	}
}
