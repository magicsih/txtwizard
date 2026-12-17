import type { Language } from '../../i18n/ui';
import { copy, type Labels } from './copy';
import { calculate, configs, display } from './math';
import texts from './guide.json';

type Label = keyof Labels;
// Expressions use the same labels as the form and results.
const formulas: Record<string, [Label, string][]> = {
	'bitcoin-fee': [['fee', '⌈{vsize} × {rate}⌉']],
	'ethereum-gas': [['fee', '{gas} × {gasPrice} ÷ 10⁹']],
	profit: [
		['cost', '{buy} × {amount} + {buyFee}'],
		['net', '{sell} × {amount} − {sellFee} − {cost}'],
		['returnRate', '{net} ÷ {cost} × 100']
	],
	dca: [
		['average', '{cost} ÷ {amount}'],
		['net', '{amount} × {price} − {cost}']
	],
	staking: [
		['reward', '{amount} × {annual} × {days} ÷ 365 × (1 − {cut})'],
		['worth', '{reward} × {price}']
	],
	mining: [
		['revenue', '{daily} × {price}'],
		['electricity', '{power} × 24 ÷ 1000 × {kwh}'],
		['dailyNet', '{revenue} − {electricity} − {fixed}']
	]
};
const rules: Record<string, string> = {
	'btc-satoshi': '1 BTC = 100 000 000 sat',
	'eth-units': '1 ETH = 10⁹ Gwei = 10¹⁸ Wei'
};
function withUnit(value: string, unit: string) {
	return value + (unit && unit !== '%' ? ' ' : '') + unit;
}
export function explain(slug: string, lang: Language) {
	const { fields, example } = configs[slug];
	const results = calculate(slug, example);
	const text = texts[lang];
	const [how, note] = text[slug as 'profit'];
	function number(label: Label) {
		const row = results.find((r) => r.label === label);
		if (row) return display(row.value, lang);
		const i = fields.findIndex(([name]) => name === label);
		return display(example[i], lang) + (fields[i][1] === '%' ? '%' : '');
	}
	const fill = (expression: string, value: (label: Label) => string) =>
		expression.replace(/\{(\w+)\}/g, (_, label) => value(label));
	const lines = rules[slug]
		? [[rules[slug], results.map((r) => withUnit(display(r.value, lang), r.unit)).join(' = ')]]
		: formulas[slug].map(([label, expression]) => {
				const { value, unit } = results.find((r) => r.label === label)!;
				const name = copy[lang][label] + (unit && ` (${unit})`);
				return [
					`${name} = ${fill(expression, (l) => copy[lang][l])}`,
					`${withUnit(display(value, lang), unit)} = ${fill(expression, number)}`
				];
			});
	return { how, note, lines, formula: text.formula, caution: text.caution };
}
