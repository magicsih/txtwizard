import { canonical, search } from './directory';
import { copy, pageLanguage, editions, localized, localePath } from './language';
import { expect, it } from 'vitest';
import { languages } from '../i18n/ui';
import { position } from './placement';
it('provides sixteen distinct canonical and alternate URLs for each tool', () => {
	expect(editions).toHaveLength(16);
	expect(new Set(editions.map(([code]) => localePath(code))).size).toBe(16);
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
it('keeps explicit language paths independent of the browser locale', () => {
	expect(pageLanguage('/compression', 'ko-KR')).toBe('en');
	expect(pageLanguage('/es/compression', 'ko-KR')).toBe('es');
	expect(pageLanguage('/', 'ko-KR')).toBe('ko-KR');
});

it('resolves 64 unique editions without duplicating directory entries', () => {
	const urls = new Set<string>();
	expect(Object.keys(copy).sort()).toEqual(
		Object.keys(languages)
			.filter((c) => c !== 'en')
			.sort()
	);
	for (const [code] of editions) {
		for (const path of ['/key-generation', '/encryption', '/decryption', '/compression'] as const) {
			const url = localePath(code, path);
			expect(canonical(url + '/')).toBe(path);
			expect(pageLanguage(url, 'it')).toBe(code);
			urls.add(url);
		}
	}
	expect(urls.size).toBe(64);
	expect(canonical('/en/encryption')).toBeUndefined();
	expect(canonical('/bad/compression')).toBeUndefined();
	expect(canonical('/ja/encryption/nested')).toBeUndefined();
	expect(search('暗号化', undefined, undefined, 'ja').map((t) => t.href)).toContain('/encryption');
	expect(search('Entschlüsselung', undefined, undefined, 'de').map((t) => t.href)).toContain(
		'/decryption'
	);
});
