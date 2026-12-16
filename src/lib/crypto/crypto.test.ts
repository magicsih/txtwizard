import { expect, it } from 'vitest';
import { categories, canonical, search } from '../tools/directory';
import { edition, editions, localePath } from '../tools/language';
import { packs } from '../i18n/ui';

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
