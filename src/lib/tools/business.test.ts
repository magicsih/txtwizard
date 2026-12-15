import { it, expect } from 'vitest';
import { calculators, calculate, weekdays } from './business';
it('checks all 20 sample answers and invalid values', () => {
	expect(
		calculators.map((c) =>
			calculate(
				c,
				c.fields.map((f) => f[1])
			)
		)
	).toEqual([
		expect.closeTo(3.2, 10),
		40,
		50,
		4,
		5,
		0.5,
		750,
		2000,
		24000,
		5,
		400,
		12,
		2,
		9,
		50,
		1200,
		500,
		600,
		7.5,
		135
	]);
	for (const c of calculators)
		expect(() =>
			calculate(
				c,
				c.fields.map(() => NaN)
			)
		).toThrow();
});
it('rejects invalid percentages and zero denominators', () => {
	expect(() => calculate(calculators[1], [0, 5])).toThrow();
	expect(() => calculate(calculators[9], [100, 101])).toThrow();
	expect(() => calculate(calculators[19], [100, 2, 110, 5, 50, 5])).toThrow();
});
it('counts weekdays including start excluding end', () => {
	expect(weekdays('2026-12-11', '2026-12-14')).toBe(1);
	expect(weekdays('2026-12-15', '2026-12-01')).toBe(10);
});
