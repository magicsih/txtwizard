import type { Utility, Field } from './model';
function between(n: number, min = 1, max = 1000) {
	if (!Number.isSafeInteger(n) || n < min || n > max) throw Error();
	return n;
}
function integer(n: number) {
	between(n, 1, 2 ** 32);
	const limit = 2 ** 32 - (2 ** 32 % n);
	let x: number;
	do {
		x = crypto.getRandomValues(new Uint32Array(1))[0];
	} while (x >= limit);
	return x % n;
}
function shuffle(a: string[]) {
	for (let i = a.length - 1; i > 0; i--) {
		const j = integer(i + 1);
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}
function list(s: string) {
	const items = s
		.split('\n')
		.map((x) => x.trim())
		.filter(Boolean);
	between(items.length, 2, 10000);
	return shuffle(items);
}
function make(
	id: string,
	title: string,
	description: string,
	fields: Field[],
	expected: string,
	guide: string,
	generate: (v: string[]) => string
): Utility {
	return {
		id,
		title,
		description,
		category: 'random',
		group: fields[0][2] === 'area' ? 'Lists' : 'Random draws',
		fields,
		guide,
		expected,
		run: generate
	};
}
const names: Field = ['Names, one per line', 'Ava\nBen\nKai\nLuca\nNoor\nMia', 'area'];
export const random = [
	make(
		'teams',
		'Team generator',
		'Split names into balanced random groups.',
		[names, ['Teams', '2']],
		'Team 2',
		'Shuffle all entries and distribute them in turn. Use 2 or more teams and at least one person per team.',
		([s, n]) => {
			const a = list(s),
				teams = Array.from(
					{ length: between(+n, 2, Math.min(a.length, 1000)) },
					() => [] as string[]
				);
			a.forEach((v, i) => teams[i % teams.length].push(v));
			return teams.map((t, i) => 'Team ' + (i + 1) + ' · ' + t.join(', ')).join('\n');
		}
	),
	make(
		'raffle',
		'Raffle picker',
		'Pick winners without replacement.',
		[names, ['Winners', '2']],
		'Winner 2',
		'Each nonempty line gets one entry. Use unique names to prevent repeated winners.',
		([s, n]) => {
			const a = list(s);
			return a
				.slice(0, between(+n, 1, a.length))
				.map((v, i) => 'Winner ' + (i + 1) + ' · ' + v)
				.join('\n');
		}
	),
	make(
		'pairings',
		'Partner matching',
		'Match people in pairs for practice.',
		[names],
		'Pair 3',
		'Uses a shuffled list. With an odd count, one person gets a bye.',
		([s]) => {
			const a = list(s);
			return Array.from(
				{ length: Math.ceil(a.length / 2) },
				(_, i) => 'Pair ' + (i + 1) + ' · ' + a[i * 2] + ' + ' + (a[i * 2 + 1] ?? 'Bye')
			).join('\n');
		}
	),
	make(
		'weighted-pick',
		'Weighted choice',
		'Draw one option with custom weights.',
		[['Option and positive weight, separated by a comma', 'North,1\nEast,2\nWest,3', 'area']],
		'Choice ·',
		'Each option occupies its weight in a pool of up to 2³² tickets. Use positive integer weights.',
		([s]) => {
			const options = list(s).map((row) => {
				const i = row.lastIndexOf(',');
				if (i <= 0) throw Error();
				return { v: row.slice(0, i), w: between(Number(row.slice(i + 1)), 1, 2 ** 32) };
			});
			let index = integer(options.reduce((sum, x) => sum + x.w, 0));
			return 'Choice · ' + options.find((o) => (index -= o.w) < 0)!.v;
		}
	),
	make(
		'integers',
		'Random integers',
		'Sample numbers from an inclusive range.',
		[
			['Minimum', '1'],
			['Maximum', '100'],
			['Draws', '5']
		],
		'Draws ·',
		'Each draw is independent. Use integral endpoints spanning at most 2³² values and up to 1,000 draws.',
		([a, b, n]) => {
			if (!Number.isSafeInteger(+a) || !Number.isSafeInteger(+b)) throw Error();
			return (
				'Draws · ' + Array.from({ length: between(+n) }, () => integer(+b - +a + 1) + +a).join(', ')
			);
		}
	),
	make(
		'dice',
		'Dice roller',
		'Roll custom dice and add a modifier.',
		[
			['Dice', '2'],
			['Sides', '6'],
			['Modifier', '0']
		],
		'Total ·',
		'Roll up to 1,000 dice with 2 to 1,000 sides. Add the modifier once after summing the rolls.',
		([n, s, m]) => {
			const a = Array.from({ length: between(+n) }, () => integer(between(+s, 2)) + 1);
			return (
				a.join(' + ') + '\nTotal · ' + (a.reduce((x, y) => x + y) + between(+m, -100000, 100000))
			);
		}
	),
	make(
		'coins',
		'Coin flip simulator',
		'Compare heads and tails across repeated trials.',
		[['Flips', '20']],
		'Tails ·',
		'An independent fair draw is made for each flip. Up to 1,000 trials.',
		([n]) => {
			const a = Array.from({ length: between(+n) }, () => integer(2));
			const h = a.filter(Boolean).length;
			return (
				'Heads · ' +
				h +
				'\nTails · ' +
				(a.length - h) +
				'\n' +
				a.map((x) => (x ? 'H' : 'T')).join(' ')
			);
		}
	),
	make(
		'cards',
		'Card dealer',
		'Deal hands from a standard deck.',
		[
			['Hands', '4'],
			['Cards per hand', '5']
		],
		'Hand 4',
		'Shuffle a 52-card deck without jokers once, then deal without replacement. Keep the total at 52 or below.',
		([n, c]) => {
			const deck = shuffle(
				[...'♠♥♦♣'].flatMap((s) => [...'A23456789', '10', 'J', 'Q', 'K'].map((x) => x + s))
			);
			if (between(+n) * between(+c) > 52) throw Error();
			return Array.from(
				{ length: +n },
				(_, i) => 'Hand ' + (i + 1) + ' · ' + deck.splice(0, +c).join(' ')
			).join('\n');
		}
	),
	make(
		'random-date',
		'Random date picker',
		'Pick a calendar day in an inclusive interval.',
		[
			['Start', '2026-01-01', 'date'],
			['End', '2026-12-31', 'date']
		],
		'2026-',
		'Each calendar day from the start through the end is equally likely. Dates use UTC.',
		([a, b]) => {
			const start = Date.parse(a);
			return new Date(start + integer((Date.parse(b) - start) / 86400000 + 1) * 86400000)
				.toISOString()
				.slice(0, 10);
		}
	),
	make(
		'bingo-draw',
		'Bingo caller',
		'Draw a unique sequence of numbered bingo balls.',
		[['Balls to call', '10']],
		'Bingo ·',
		'Shuffle the 75 numbers once. Each block of 15 belongs to one letter of BINGO.',
		([n]) =>
			'Bingo · ' +
			shuffle(Array.from({ length: 75 }, (_, i) => 'BINGO'[Math.floor(i / 15)] + (i + 1)))
				.slice(0, between(+n, 1, 75))
				.join(', ')
	)
];
