import { describe, it, expect } from 'vitest';
import { studio } from './studio';
function run(id: string, ...values: string[]) {
	const tool = studio.find((x) => x.id === id);
	if (!tool) throw Error(id);
	return tool.run(values, 'en');
}
it('registers all four groups once', () => {
	expect(new Set(studio.map((t) => t.id)).size).toBe(68);
	for (const [category, count] of Object.entries({
		coding: 18,
		text: 20,
		design: 15,
		productivity: 15
	})) {
		expect(studio.filter((t) => t.category === category)).toHaveLength(count);
	}
});
for (const tool of studio) {
	it(tool.id + ' has a reproducible working example', async () => {
		expect(tool.id).toMatch(/^[a-z][a-z0-9-]+$/);
		expect(tool.fields.every((f) => !!f[1].trim() && f[1] === f[1].trim())).toBe(true);
		expect(tool.expected.trim().length).toBeGreaterThan(1);
		const output = await tool.run(
			tool.fields.map((f) => f[1]),
			'en'
		);
		expect(output).toContain(tool.expected);
		expect(output).not.toMatch(/NaN|Infinity|undefined/);
	});
}
describe('data boundaries', () => {
	it('converts large integers without rounding', () =>
		expect(run('radix', 'FFFFFFFFFFFFFFFF', '16', '10')).toBe('18446744073709551615'));
	it('resolves only own JSON properties and escaped keys', () => {
		expect(run('json-pointer', '{"a/b":{"~x":1}}', '/a~1b/~0x')).toBe('1');
		expect(() => run('json-pointer', '{}', '/constructor')).toThrow();
	});
	it('preserves user-supplied keys and rejects malformed input', async () => {
		expect(run('merge-patch', '{"a":3,"b":[0]}', '{"a":null,"__proto__":"ok"}')).toContain(
			'"__proto__": "ok"'
		);
		expect(() => run('json-lines', '{}\n{}x')).toThrow();
		await expect(run('csv-transpose', 'a,b\nx')).rejects.toThrow();
		expect(() => run('radix', '1z', '10', '2')).toThrow();
	});
	it('sorts numeric semver identifiers', () =>
		expect(run('version-order', '1.0.0\n1.0.0-rc.11\n1.0.0-rc.2')).toBe(
			'1.0.0-rc.2\n1.0.0-rc.11\n1.0.0'
		));
});
describe('text and design', () => {
	it('keeps emoji sequences intact', () => expect(run('reverse-text', 'a👩🏾‍💻b')).toBe('b👩🏾‍💻a'));
	it('does not expand replacement metacharacters', () =>
		expect(run('literal-replace', 'ABAB', 'AB', '$&')).toBe('$&$&'));
	it('checks contrast on both extremes', () => {
		expect(run('color-contrast', '#000000', '#ffffff')).toContain('21:1');
		expect(run('color-contrast', '#ffffff', '#ffffff')).toContain('Fail');
		expect(() => run('color-contrast', '#123', '#234567')).toThrow();
	});
	it('rejects impossible layouts', () =>
		expect(() => run('column-grid', '10', '4', '20', '0')).toThrow());
});
describe('time and lists', () => {
	it('rolls over to tomorrow', () =>
		expect(run('agenda', '23:55', 'Close | 15')).toContain('00:10'));
	it('rejects invalid times', () => expect(() => run('agenda', '24:10', 'Plan | 10')).toThrow());
	it('validates estimate order', () => expect(() => run('pert', '1', '8', '4')).toThrow());
	it('distinguishes an empty intersection', () =>
		expect(run('list-sets', 'alpha', 'beta', 'Intersection')).toContain('No items'));
});
describe('catalog contracts', () => {
	it('keeps visible inputs unique, rejects bad enumerations and invalid numbers', () => {
		for (const tool of studio) {
			const defaults = tool.fields.map((f) => f[1]);
			expect(new Set(tool.fields.map((f) => f[0])).size).toBe(defaults.length);
			for (const [i, [, initial, kind]] of tool.fields.entries()) {
				if (Array.isArray(kind)) expect(kind).toContain(initial);
				if (!kind || Array.isArray(kind)) {
					const values = defaults.slice();
					values[i] = 'not-a-value';
					expect(() => tool.run(values, 'en'), tool.id).toThrow();
				}
			}
		}
	});
	it('runs every default under German and Arabic regional formatting', async () => {
		for (const tool of studio)
			for (const locale of ['de', 'ar']) {
				const result = await tool.run(
					tool.fields.map((f) => f[1]),
					locale
				);
				expect(result.trim().length, tool.id).toBeGreaterThan(0);
				expect(result, tool.id).not.toMatch(/NaN|Infinity|undefined/);
			}
		expect(studio.find((x) => x.id === 'pert')!.run(['2', '3', '6'], 'de')).toContain('3,333');
	});
	it('checks dates before calculating workloads', () => {
		expect(() => run('daily-quota', '10', '2', '2026-02-29', '2026-03-02', '0')).toThrow();
		expect(run('common-window', '08:00 | 09:00\n09:00 | 10:00')).toBe('No shared time.');
		expect(run('streaks', '2024-02-28\n2024-03-01\n2024-02-29')).toContain('3 days');
	});
	it('protects data formats and limits unbounded expansion', async () => {
		expect(() => run('json-pointer', '{"a":9007199254740993}', '/a')).toThrow();
		expect(() => run('literal-replace', 'a'.repeat(1200), 'a', 'a'.repeat(1000))).toThrow();
		expect(await run('csv-transpose', 'Name,Label\n"Sam, Lee",=1+1')).toBe(
			'Name,"Sam, Lee"\nLabel,"\'=1+1"'
		);
	});
	it('keeps color cases and endpoints usable', () => {
		expect(run('color-contrast', '#767676', '#FFFFFF')).toContain('Regular AA · Pass');
		expect(run('color-contrast', '#777777', '#FFFFFF')).toContain('Regular AA · Fail');
		expect(run('flatten-opacity', '#FFFFFF', '#FF0000', '0')).toBe('#FF0000');
		expect(run('flatten-opacity', '#FFFFFF', '#FF0000', '100')).toBe('#FFFFFF');
	});
});
