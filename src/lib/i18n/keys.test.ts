import { describe, expect, it } from 'vitest';
import { keyCopy } from './keys';
import { languages } from './ui';

describe('key generator translations', () => {
	it('provides a local search page and complete form in each supported language', () => {
		expect(Object.keys(keyCopy).sort()).toEqual(Object.keys(languages).sort());
		const entries = Object.values(keyCopy);
		expect(new Set(entries.map((item) => item.title)).size).toBe(16);
		expect(new Set(entries.map((item) => item.description)).size).toBe(16);
		for (const item of entries) {
			expect(Object.keys(item).sort()).toEqual(Object.keys(keyCopy.en).sort());
			for (const field of Object.values(item)) expect(field.trim().length).toBeGreaterThan(0);
			expect(item.title).toMatch(/Bitcoin|BTC|비트코인|ビットコイン|比特币|बिटकॉइन|بيتكوين/);
			expect(item.title).toMatch(/Ethereum|ETH|이더리움|イーサリアム|以太坊|एथेरियम|إيثريوم/);
			expect(item.description).toContain('WIF');
			expect(item.description).toContain('HEX');
		}
	});
	it('localizes instructions, errors and important safety notices in all translations', () => {
		for (const field of ['usage', 'safety', 'invalid', 'unavailable'] as const) {
			expect(new Set(Object.values(keyCopy).map((item) => item[field])).size).toBe(16);
		}
	});
});
