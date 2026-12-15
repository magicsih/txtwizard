import { expect, it } from 'vitest';
import { editions, localized, localePath } from './language';
import { position } from './placement';
it('provides seven distinct canonical and alternate URLs', () => {
	expect(editions).toHaveLength(7);
	expect(new Set(editions.map(([code]) => localePath(code))).size).toBe(7);
	expect(localePath('en')).toBe('/compression');
	expect(localePath('ko')).toBe('/ko/compression');
	expect(localized('en-US')).toBe('en');
	expect(localized('fr')).toBe('fr');
});
it('moves just one existing slot for the second 28 days', () => {
	const start = Date.UTC(2026, 11, 16);
	expect(position(start - 1)).toBe('before');
	expect(position(start)).toBe('baseline');
	expect(position(start + 28 * 86400000)).toBe('below-guide');
	expect(position(start + 56 * 86400000)).toBe('after');
});
it('keeps explicit language paths independent of the browser locale', async () => {
	const { pageLanguage } = await import('./language');
	expect(pageLanguage('/compression', 'ko-KR')).toBe('en');
	expect(pageLanguage('/es/compression', 'ko-KR')).toBe('es');
	expect(pageLanguage('/', 'ko-KR')).toBe('ko-KR');
});
