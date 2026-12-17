import { expect, it } from 'vitest';
import { categories, canonical, localizedTool, search } from '../tools/directory';
import { categoryPath, edition, editions, localePath } from '../tools/language';
import { packs } from '../i18n/ui';
import texts from './directory.json';

it('lists 17 crypto tools once, with 272 edition URLs that share history and favorites', () => {
	const tools = categories.find((c) => c.id === 'crypto')?.groups.flatMap((g) => g.tools) ?? [];
	expect(tools).toHaveLength(17);
	const urls = new Set();
	for (const tool of tools) {
		const entry = edition(tool.href)!;
		for (const [code] of editions) {
			const url = localePath(code, entry.path);
			expect(canonical(url)).toBe(tool.href);
			expect(edition(url)?.code).toBe(code);
			expect(packs[code].crypto).toBeTruthy();
			urls.add(url);
		}
	}
	expect(urls.size).toBe(272);
	expect(search('양자 위험', undefined, undefined, 'ko').map((t) => t.href)).toContain(
		'/crypto/quantum-risk'
	);
	expect(edition('/ko/crypto/not-a-tool')).toBeUndefined();
	expect(edition('/ko/crypto/quantum-risk/extra')).toBeUndefined();
	expect(edition('/en/crypto/staking')).toBeUndefined();
});

it('lists the crypto tools on one page per language and keeps that page out of the history', () => {
	const urls = editions.map(([code]) => {
		const url = categoryPath('crypto', code);
		expect(edition(url)).toEqual({ code, path: '/crypto' });
		expect(canonical(url)).toBeUndefined();
		expect(localizedTool('/crypto', code)).toBeUndefined();
		return url;
	});
	expect(new Set(urls).size).toBe(16);
	expect(urls).toContain('/crypto');
	expect(urls).toContain('/ko/crypto');
	expect(categoryPath('pdf', 'ko')).toBe('/pdf');
	expect(edition('/en/crypto')).toBeUndefined();
	const all = editions.map(([code]) => texts[code]);
	expect(new Set(all.map((t) => t.title)).size).toBe(16);
	expect(new Set(all.map((t) => t.description)).size).toBe(16);
});
