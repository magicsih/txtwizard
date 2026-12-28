import { gzipSync, strToU8 } from 'fflate';

// Synthetic files with a fixed pseudo-random sequence, so every build measures the same content.
function sequence(seed: number) {
	return (limit: number) => {
		seed = (seed * 48271) % 2147483647;
		return seed % limit;
	};
}
function rows(count: number, row: (index: number, next: (limit: number) => number) => string) {
	const next = sequence(20261228);
	return Array.from({ length: count }, (_, index) => row(index, next)).join('\n');
}
const pad = (value: number) => String(value).padStart(2, '0');
const files: [string, string][] = [
	[
		'Server log, 1,000 lines',
		rows(
			1000,
			(i, next) =>
				`2026-12-01T10:${pad(Math.floor(i / 60) % 60)}:${pad(i % 60)}Z INFO GET /items/${next(5000)} 200 ${next(900)}ms`
		)
	],
	[
		'CSV table, 1,000 rows',
		rows(
			1000,
			(i, next) =>
				`${i + 1},${['Lima', 'Oslo', 'Paris'][next(3)]},${next(100)},${next(10000) / 100}`
		)
	],
	['One short sentence', 'Meet me at the station at noon.']
];
export const samples = files.map(([name, text]) => {
	const data = strToU8(text);
	return { name, before: data.length, after: gzipSync(data, { level: 9 }).length };
});
