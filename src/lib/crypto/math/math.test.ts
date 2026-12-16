import { expect, it } from 'vitest';
import { mathDescription, copy } from './copy';
import { calculate, configs, display } from './math';
import { languages } from '../../i18n/ui';

it('provides eight localized descriptions and complete examples in each language', () => {
	expect(Object.keys(copy).sort()).toEqual(Object.keys(languages).sort());
	expect(Object.keys(configs)).toHaveLength(8);
	for (const lang of Object.keys(copy) as (keyof typeof copy)[]) {
		expect(Object.keys(copy[lang])).toEqual(Object.keys(copy.en));
		expect(new Set(Object.keys(configs).map((slug) => mathDescription(slug, lang))).size).toBe(8);
		for (const [slug, tool] of Object.entries(configs)) {
			expect(mathDescription(slug, lang).length).toBeGreaterThan(16);
			expect(calculate(slug, tool.example, lang).length).toBeGreaterThan(1);
		}
	}
});
it('keeps all digits in either direction including values above Number.MAX_SAFE_INTEGER', () => {
	expect(calculate('btc-satoshi', ['1.00000001', 'BTC'])[1].value).toBe('100000001');
	expect(calculate('btc-satoshi', ['1', 'sat'])[0].value).toBe('0.00000001');
	expect(calculate('eth-units', ['12345678901234567890123456789', 'Wei'])[0].value).toBe(
		'12345678901.234567890123456789'
	);
	expect(calculate('eth-units', ['0.000000001', 'Gwei'])[2].value).toBe('1');
	expect(calculate('eth-units', ['0,5', 'ETH'], 'de')[2].value).toBe('500000000000000000');
	expect(calculate('eth-units', ['١٫٥', 'ETH'], 'ar')[2].value).toBe('1500000000000000000');
});
it('rejects fractional base units, malformed inputs, zero price divisors and impossible rates', () => {
	for (const [slug, values] of [
		['btc-satoshi', ['0.000000001', 'BTC']],
		['btc-satoshi', ['0.01', 'sat']],
		['eth-units', ['1e25', 'Wei']],
		['eth-units', ['1.0000000001', 'Gwei']],
		['ethereum-gas', ['10.5', '1', '1']],
		['bitcoin-fee', ['', '1', '1']],
		['profit', ['1', '-1', '2', '0', '0']],
		['dca', ['1', '20\n0', '1', '0']],
		['staking', ['1', '4', '20', '110', '4']],
		['mining', ['1', '2', '3', '4', '-3']]
	] as [string, string[]][])
		expect(() => calculate(slug, values)).toThrow();
});
it('rounds up fees to a whole satoshi and converts gas used at the effective price', () => {
	expect(calculate('bitcoin-fee', ['101', '1.01', '100000'])[0].value).toBe('103');
	expect(calculate('ethereum-gas', ['21000', '12.5', '2000']).map((r) => r.value)).toEqual([
		'0.0002625',
		'262500000000000',
		'0.525'
	]);
});
it('retains losses and adds each fixed fee to cost', () => {
	expect(calculate('profit', ['2', '30', '20', '1', '2'])[0].value).toBe('-23');
	expect(calculate('dca', ['100', '100\n50', '50', '1']).map((r) => r.value)).toEqual([
		'3',
		'202',
		'67.33333333',
		'-52'
	]);
	expect(calculate('staking', ['10', '10', '365', '10', '2500']).map((r) => r.value)).toEqual([
		'0.9',
		'2250'
	]);
	expect(calculate('mining', ['0.001', '20000', '1000', '1', '2']).map((r) => r.value)).toEqual([
		'-6',
		'20',
		'24'
	]);
});

it('accepts the rendered locale defaults without changing the numbers', () => {
	for (const lang of Object.keys(copy) as (keyof typeof copy)[]) {
		for (const [slug, tool] of Object.entries(configs)) {
			const values = tool.example.map((v, i) =>
				Array.isArray(tool.fields[i][1])
					? v
					: v
							.split('\n')
							.map((n) => display(n, lang))
							.join('\n')
			);
			expect(calculate(slug, values, lang)).toEqual(calculate(slug, tool.example));
		}
	}
});
it('keeps loss values negative and rounds fractional cents at display time', () => {
	expect(calculate('profit', ['2', '30', '20', '1', '2'])[1].value).toBe('-37.7049');
	expect(calculate('dca', ['1', '3\n3\n3', '1', '0'])[0].value).toBe('1');
	expect(calculate('bitcoin-fee', ['101', '1.01', '100000'])[2].value).toBe('0.103');
	expect(calculate('mining', ['1', '24', '1000', '1', '1'])[0].value).toBe('-1');
});
