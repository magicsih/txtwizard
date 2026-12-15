import { it, expect } from 'vitest';
import { categories, tools, search, historyPaths, readPaths, canonical } from './directory';
it('groups every tool once', () => {
	expect(categories.map((c) => c.groups.flatMap((g) => g.tools).length)).toEqual([
		45, 25, 20, 31, 20, 15, 25, 24, 10, 25, 20, 20, 15, 15
	]);
	expect(new Set(tools.map((t) => t.href)).size).toBe(310);
});
it('matches aliases and localized titles', () => {
	expect(search('GZip text').map((t) => t.href)).toContain('/compression');
	expect(search('jpeg').map((t) => t.href)).toContain('/images/png-jpg');
	expect(search('압축', (k) => (k === 'compression' ? '압축' : ''))[0].href).toBe('/compression');
	expect(search('unmatchedxxx')).toEqual([]);
});
it('keeps five unique canonical paths only', () => {
	expect(canonical('/ko/compression/')).toBe('/compression');
	expect(canonical('/compression?q=private')).toBeUndefined();
	expect(
		historyPaths('/jwt', ['/json', '/jwt', '/regex', '/comparison', '/compression', '/timestamp'])
	).toEqual(['/jwt', '/json', '/regex', '/comparison', '/compression']);
	expect(
		readPaths(() => {
			throw Error();
		})
	).toEqual([]);
	expect(readPaths(() => '["/jwt","/jwt","/unknown",12]')).toEqual(['/jwt']);
});
