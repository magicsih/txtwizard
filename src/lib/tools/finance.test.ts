import { it, expect } from 'vitest';
import { schedule } from './finance';
it('zero interest and month-end deposits', () => {
	expect(schedule('loan', 1200, 0, 12, 0).value).toBe(100);
	expect(schedule('compound', 1000, 12, 1, 100).value).toBe(1110);
	expect(schedule('goal', 0, 0, 12, 1200).value).toBe(100);
});
it('checks a fixed rate loan and inverts savings', () => {
	const plan = schedule('loan', 100000, 6, 360, 0);
	expect(plan.value).toBeCloseTo(599.55, 2);
	expect(plan.rows.at(-1)?.balance).toBe(0);
	const target = schedule('compound', 1500, 7, 60, 120).value;
	expect(schedule('goal', 1500, 7, 60, target).value).toBeCloseTo(120);
	expect(schedule('goal', 1500, 7, 60, 100).value).toBe(0);
});
it('rejects invalid terms', () => {
	for (const n of [0, 0.5, 601, NaN]) expect(() => schedule('loan', 100, 1, n, 0)).toThrow();
});
it('values long loans from their remaining payments', () => {
	const plan = schedule('loan', 300000, 80, 600, 0);
	expect(plan.total).toBeCloseTo(11700000, 2);
	expect(plan.rows[598].balance).toBeCloseTo(18750, 2);
	expect(plan.rows[599].interest).toBeCloseTo(1250, 2);
});
