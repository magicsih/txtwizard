import { describe, expect, it } from 'vitest';
import { commerce } from './commerce';

function run(id: string, ...inputs: (number | string)[]) {
	const tool = commerce.find((t) => t.id === id);
	if (!tool) throw Error('Missing ' + id);
	return tool.run(inputs.map(String), 'en');
}

describe('commerce directory', () => {
	it.each([
		['finance', 22],
		['business', 10],
		['marketing', 20]
	] as const)('contains the complete %s set', (category, total) => {
		expect(commerce.filter((t) => t.category === category)).toHaveLength(total);
	});
	it('has 52 distinct tools with functioning examples', async () => {
		expect(new Set(commerce.map((t) => t.id)).size).toEqual(52);
		expect(new Set(commerce.map((t) => t.expected)).size).toEqual(52);
		for (const t of commerce) {
			const values = t.fields.map((f) => f[1]);
			expect(values.every((v) => v.trim())).toBe(true);
			const result = await t.run(values, 'en');
			expect(t.expected.length).toBeGreaterThan(1);
			expect(result, t.id).toContain(t.expected);
			expect(result).not.toMatch(/NaN|undefined|∞/);
			expect(await t.run(values, 'ar')).toBeTruthy();
			for (const invalid of ['', '   ']) {
				expect(() => t.run([invalid, ...values.slice(1)], 'en'), t.id).toThrow();
			}
			for (let i = 0; i < t.fields.length; i++) {
				if (t.fields[i][2]) continue;
				for (const invalid of ['Infinity', '-Infinity', 'NaN', '-1e60', 'not a number']) {
					const bad = [...values];
					bad[i] = invalid;
					expect(() => t.run(bad, 'en'), t.id).toThrow();
				}
			}
		}
	});
});

const samples: [string, number[], string][] = [
	['extra-payments', [1200, 0, 12, 100], '6 months'],
	['savings-time', [800, 1000, 100, 0], '2 months'],
	['savings-time', [800, 800, 0, 0], '0 months'],
	['simple-interest', [1000, 4, 6], '20.00'],
	['effective-yield', [12, 12], '12.68%'],
	['real-return', [5, 5], '0.00%'],
	['purchasing-power', [110, 10, 1], '100.00'],
	['cagr', [100, 81, 2], '-10.00%'],
	['present-value', [121, 10, 2], '100.00'],
	['project-npv', [300, 110, 10, 1], '-200.00'],
	['debt-to-income', [3000, 450], '15.00%'],
	['loan-to-value', [100000, 80000], '80.00%'],
	['net-worth', [100, 50, 0, 200], '-50.00'],
	['emergency-fund', [2000, 6, 5000], '7,000.00'],
	['savings-rate', [400, 500], '-25.00%'],
	['card-payoff', [100, 12, 101], '1 month'],
	['refinance-cost', [6000, 0, 12, 0, 24, 100], '-100.00'],
	['rental-yield', [100000, 1000, 2000], '10.00%'],
	['dividend-yield', [50, 1, 4], '8.00%'],
	['bond-price', [100, 0, 10, 1], '90.91'],
	['average-cost', [10, 20, 5, 50, 15], '31.00'],
	['portfolio-balance', [10000, 4500, 50], '500.00'],
	['drawdown', [12000, 0, 12, 0, 0], '1,000.00'],
	['cash-runway', [30000, 5000, 8000], '10.00 months'],
	['working-capital', [20000, 5000], '15,000.00'],
	['cash-cycle', [40, 12, 32], '20.00 days'],
	['reorder-point', [3, 10, 5], '35 units'],
	['order-quantity', [500, 10, 1], '100 units'],
	['capacity-use', [80, 100], '80.00%'],
	['depreciation', [1000, 200, 4], '200.00'],
	['labor-cost', [10, 40, 20, 10], '8,800.00'],
	['invoice-balance', [500, 10, 25, 100], '375.00'],
	['payback-period', [2500, 400, 150], '10.00 months'],
	['click-through-rate', [500, 50], '10.00%'],
	['conversion-rate', [200, 8], '4.00%'],
	['customer-acquisition', [500, 1500, 20], '100.00'],
	['average-order', [2500, 500, 25], '80.00'],
	['cart-abandonment', [200, 40], '80.00%'],
	['ad-frequency', [500, 200], '2.50'],
	['engagement-rate', [100, 5, 4, 2], '11.00%'],
	['email-funnel', [100, 10, 45, 9], '20.00%'],
	['lead-forecast', [1000, 20, 50, 10, 100], '1,000.00'],
	['viral-coefficient', [100, 500, 10], '0.50'],
	['nps-score', [20, 10, 10], '25.00'],
	['conversion-lift', [100, 10, 200, 30], '50.00%'],
	['campaign-pacing', [1000, 400, 10, 4], '100.00'],
	['search-opportunity', [10000, 100, 3], '200'],
	['affiliate-commission', [2000, 200, 10], '180.00']
];
it.each(samples)('%s computes an independent scenario', (id, inputs, expected) => {
	expect(run(id, ...inputs)).toContain(expected);
});
it('builds campaign links without losing the fragment or unrelated query parameters', () => {
	expect(
		run(
			'utm-builder',
			'https://example.com/a?ref=1&utm_source=old#here',
			'test source',
			'mail',
			'q&b'
		)
	).toEqual(
		'https://example.com/a?ref=1&utm_source=test+source&utm_medium=mail&utm_campaign=q%26b#here'
	);
});
it('audits search content locally', () => {
	expect(run('keyword-density', 'Tea, tea! teaspoon tea', 'tea')).toContain('75.00%');
	expect(run('keyword-gap', 'Alpha\nbeta', 'BETA\nGamma')).toContain('Gamma');
	expect(run('snippet-preview', 'Tea ☕', 'An offer')).toContain('5 characters');
	expect(
		run('link-audit', 'https://example.com/a\nhttps://example.com/a#b\nhttps://example.com/b')
	).toContain('2 unique');
});
it.each([
	['extra-payments', 1000, 5, 0, 50],
	['card-payoff', 1000, 12, 10],
	['savings-time', 0, 100, 0, 5],
	['simple-interest', -1, 10, 24],
	['effective-yield', 10, 1.5],
	['debt-to-income', 0, 300],
	['portfolio-balance', 100, 150, 10],
	['order-quantity', 20, 10, 0],
	['depreciation', 100, 200, 1],
	['click-through-rate', 100, 1.5],
	['conversion-rate', 50, 51],
	['conversion-lift', 50, 0, 50, 20],
	['email-funnel', 100, 10, 100, 10],
	['nps-score', 0, 0, 0],
	['campaign-pacing', 100, 10, 5, 6],
	['utm-builder', 'javascript:alert(1)', 'a', 'b', 'c'],
	['link-audit', 'https://user:pass@example.com/']
] as [string, ...(number | string)[]][])('rejects invalid input in %s', (id, ...inputs) => {
	expect(() => run(id, ...inputs)).toThrow();
});
it('steps withdrawals up annually and leaves the chosen reserve', () => {
	const plan = run('drawdown', 26200, 0, 24, 10, 1000);
	expect(plan).toContain('1,000.00 USD');
	expect(plan).toContain('1,100.00 USD');
	expect(plan).toContain('25,200.00 USD');
	expect(() => run('drawdown', 100, 0, 12, 3, 120)).toThrow();
});
it('handles long terms and partial final payments', () => {
	expect(run('extra-payments', 10000, 99, 600, 0)).toContain('600 months');
	expect(run('extra-payments', 10000, 10, 360, 50000)).toContain('1 month');
	expect(run('card-payoff', 1000, 0, 300)).toContain('100.00 USD');
	expect(run('card-payoff', 100, 12, 101)).toContain('1.00 USD');
});
it('localizes the decimal parts of amounts', () => {
	const tool = commerce.find((t) => t.id === 'simple-interest')!;
	expect(tool.run(['1000', '4', '6'], 'de')).toContain('20,00 USD');
});
