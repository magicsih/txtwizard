import { it, expect } from 'vitest';
import { utilities } from './index';
import { packs, language } from '../i18n/ui';
it('has complete, nonempty language packs with regional fallback', () => {
	expect(Object.keys(packs)).toHaveLength(16);
	for (const pack of Object.values(packs)) {
		expect(Object.keys(pack).sort()).toEqual(Object.keys(packs.en).sort());
		expect(Object.values(pack).every((v) => v.trim())).toBe(true);
	}
	expect(language('pt-BR')).toBe('pt');
	expect(language('zz')).toBe('en');
});
it('executes every tool on its example', async () => {
	expect(utilities.length).toBe(179);
	for (const tool of utilities) {
		expect(tool.expected.trim(), tool.id).toBeTruthy();
		expect(
			await tool.run(
				tool.fields.map((x) => x[1]),
				'en'
			),
			tool.id
		).toContain(tool.expected);
	}
});
it('validates limits, locale and unit conversions', async () => {
	const run = (id: string, ...args: string[]) =>
		utilities.find((t) => t.id === id)!.run(args, 'de');
	expect(run('temperature', '-40', '°C', '°F')).toContain('-40');
	expect(() => run('temperature', '-1', 'K', '°C')).toThrow();
	expect(() => run('percentage', '10', '0')).toThrow();
	expect(run('age', '2000-02-29', '2025-02-28')).toContain('Years · 24');
	expect(run('length', '150', 'cm', 'm')).toContain('1,5');
	expect(() => run('teams', 'a\nb', '3')).toThrow();
	expect(() => run('discount', '15', '110')).toThrow();
	expect(() => run('age', '2026-02-30', '2026-03-01')).toThrow();
});
