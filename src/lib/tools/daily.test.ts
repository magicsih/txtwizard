import { it, expect } from 'vitest';
import { dayKey, recent, match } from './daily';
it('uses UTC, keeps the most recent thirty dates', () => {
	const date = dayKey(new Date('2026-12-16T08:59:59+09:00'));
	expect(date).toBe('2026-12-15');
	expect(dayKey(new Date('2026-12-16T09:00:00+09:00'))).toBe('2026-12-16');
	expect(recent('2026-11-15', date)).toBe(false);
	expect(recent('2026-11-16', date)).toBe(true);
});
it('recognizes a word in either direction', () => {
	expect(match(9, 6, [6, 7, 8, 9])).toBe(true);
	expect(match(6, 9, [6, 7, 8, 9])).toBe(true);
	expect(match(6, 8, [6, 7, 8, 9])).toBe(false);
});
