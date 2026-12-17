import { expect, it } from 'vitest';
import { languages, type Language } from '../../i18n/ui';
import { copy } from './copy';
import { explain } from './guide';
import { configs } from './math';

const codes = Object.keys(languages) as Language[];
it('shows formulas with the labels on screen and numbers from the calculator', () => {
	expect(explain('profit', 'en').lines).toEqual([
		['Total cost (USD) = Buy price per coin × Coin quantity + Buy fee', '201 USD = 100 × 2 + 1'],
		[
			'Profit or loss (USD) = Sell price per coin × Coin quantity − Sell fee − Total cost',
			'48 USD = 125 × 2 − 1 − 201'
		],
		['Return (%) = Profit or loss ÷ Total cost × 100', '23.8806% = 48 ÷ 201 × 100']
	]);
	expect(explain('bitcoin-fee', 'de').lines).toEqual([
		['Gebühr (sat) = ⌈Virtuelle Größe × Gebührensatz⌉', '494 sat = ⌈141 × 3,5⌉']
	]);
	expect(explain('staking', 'ko').lines[0]).toEqual([
		'수수료 차감 후 보상 수량 = 코인 수량 × 연간 보상률 × 일수 ÷ 365 × (1 − 보상 수수료율)',
		'0.45 = 10 × 5% × 365 ÷ 365 × (1 − 10%)'
	]);
	expect(explain('btc-satoshi', 'en').lines).toEqual([
		['1 BTC = 100 000 000 sat', '0.00000001 BTC = 1 sat']
	]);
});
it('explains all eight calculators in every language without gaps or shared text', () => {
	for (const lang of codes) {
		const seen = new Set<string>();
		for (const slug of Object.keys(configs)) {
			const guide = explain(slug, lang);
			expect(guide.lines.length).toBeGreaterThan(0);
			for (const text of [
				...guide.lines.flat(),
				guide.how,
				guide.note,
				guide.formula,
				guide.caution
			]) {
				expect(text.trim(), lang + slug).toBeTruthy();
				expect(text, lang + slug).not.toMatch(/[{}]|undefined/);
			}
			seen.add(guide.how).add(guide.note);
		}
		expect(seen.size, lang).toBe(16);
		// A formula must not use one name for two values.
		for (const [, { fields }] of Object.entries(configs)) {
			const names = fields.map(([label]) => copy[lang][label]);
			expect(new Set([...names, copy[lang].fee]).size, lang).toBe(names.length + 1);
		}
	}
	for (const slug of Object.keys(configs))
		expect(new Set(codes.map((lang) => explain(slug, lang).how)).size).toBe(16);
});
