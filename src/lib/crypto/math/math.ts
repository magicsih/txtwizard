import type { Language } from '$lib/i18n/ui';
import type { Labels } from './copy';

type Field = [label: keyof Labels, unit?: string | string[]];
type Tool = { fields: Field[]; example: string[]; rule: string; source: string };
type Row = { label: keyof Labels; value: string; unit: string };
const usd: Field = ['price', 'USD'];
const bitcoin = 'https://developer.bitcoin.org/glossary.html';
const ethereum = 'https://ethereum.org/developers/docs/intro-to-ether/';
export const configs: Record<string, Tool> = {
	'btc-satoshi': {
		fields: [['amount'], ['unit', ['BTC', 'sat']]],
		example: ['0.00000001', 'BTC'],
		rule: '1 BTC = 100 000 000 sat',
		source: bitcoin
	},
	'eth-units': {
		fields: [['amount'], ['unit', ['ETH', 'Gwei', 'Wei']]],
		example: ['1.000000000000000001', 'ETH'],
		rule: '1 ETH = 10⁹ Gwei = 10¹⁸ Wei',
		source: ethereum
	},
	'bitcoin-fee': {
		fields: [['vsize', 'vB'], ['rate', 'sat/vB'], usd],
		example: ['141', '3.5', '70000'],
		rule: '⌈vB × sat/vB⌉ = sat',
		source: 'https://doxygen.bitcoincore.org/class_c_fee_rate.html'
	},
	'ethereum-gas': {
		fields: [['gas'], ['gasPrice', 'Gwei'], usd],
		example: ['21000', '12.5', '2000'],
		rule: 'gas × Gwei/gas ÷ 10⁹ = ETH',
		source: 'https://ethereum.org/developers/docs/gas/'
	},
	profit: {
		fields: [['amount'], ['buy', 'USD'], ['sell', 'USD'], ['buyFee', 'USD'], ['sellFee', 'USD']],
		example: ['2', '100', '125', '1', '1'],
		rule: '',
		source: ''
	},
	dca: {
		fields: [['each', 'USD'], ['prices', 'USD'], usd, ['perFee', 'USD']],
		example: ['100', '50\n100\n80', '80', '1'],
		rule: '',
		source:
			'https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging'
	},
	staking: {
		fields: [['amount'], ['annual', '%'], ['days'], ['cut', '%'], usd],
		example: ['10', '5', '365', '10', '2000'],
		rule: '',
		source: 'https://ethereum.org/staking/'
	},
	mining: {
		fields: [['daily'], usd, ['power', 'W'], ['kwh', 'USD/kWh'], ['fixed', 'USD']],
		example: ['0.0002', '70000', '1200', '0.15', '1'],
		rule: 'W × 24 ÷ 1 000 = kWh',
		source: ''
	}
};
const precision: Record<string, number> = { BTC: 8, sat: 0, ETH: 18, Gwei: 9, Wei: 0 };
const scale = (n: number) => 10n ** BigInt(n);
function decimal(lang: Language) {
	return (
		new Intl.NumberFormat(lang).formatToParts(1.1).find((p) => p.type === 'decimal')?.value ?? '.'
	);
}
function parse(input: string, lang: Language, places = 18) {
	const text = input
		.trim()
		.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
		.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 2406))
		.replace('٫', '.')
		.replace(decimal(lang), '.');
	const [whole, fraction = ''] = text.split('.');
	if (!/^\d{1,78}(?:\.\d+)?$/.test(text) || fraction.length > places) throw Error('decimal');
	return { n: BigInt(whole + fraction), d: scale(fraction.length) };
}
export function display(value: string, lang: Language) {
	const [whole, fraction] = value.split('.');
	const digits = new Intl.NumberFormat(lang, { useGrouping: false });
	const local = digits.format(BigInt(whole));
	const sign = value.startsWith('-') && whole === '-0' ? '-' : '';
	return (
		sign +
		local +
		(fraction ? decimal(lang) + fraction.replace(/\d/g, (d) => digits.format(+d)) : '')
	);
}
// Keep quotients exact across all purchases. Only round the final display.
class Amount {
	constructor(
		readonly n: bigint,
		readonly d: bigint = 1n
	) {}
	add(b: Amount) {
		return new Amount(this.n * b.d + b.n * this.d, this.d * b.d);
	}
	minus(b: Amount) {
		return this.add(new Amount(-b.n, b.d));
	}
	times(b: Amount) {
		return new Amount(this.n * b.n, this.d * b.d);
	}
	over(b: Amount) {
		if (b.n <= 0n) throw Error('divisor');
		return new Amount(this.n * b.d, this.d * b.n);
	}
	text(places: number) {
		const abs = this.n < 0n ? -this.n : this.n;
		const num = ((2n * abs * scale(places) + this.d) / (2n * this.d))
			.toString()
			.padStart(places + 1, '0');
		const tail = places ? num.slice(-places).replace(/0+$/, '') : '';
		return (
			(this.n < 0n && BigInt(num) !== 0n ? '-' : '') +
			num.slice(0, num.length - places) +
			(tail ? '.' + tail : '')
		);
	}
}
export function calculate(slug: string, values: string[], lang: Language = 'en'): Row[] {
	const tool = configs[slug];
	if (!tool || values.length !== tool.fields.length) throw Error('fields');
	const number = (s: string, places = 18, allowZero = false) => {
		const { n, d } = parse(s, lang, places);
		if (!allowZero && n === 0n) throw Error('positive');
		return new Amount(n, d);
	};
	const get = (i: number, places = 18, allowZero = false) => number(values[i], places, allowZero);
	const row = (label: keyof Labels, a: Amount, unit = 'USD', places = 8) => ({
		label,
		value: a.text(places),
		unit
	});
	const hundred = new Amount(100n);
	if (slug === 'btc-satoshi' || slug === 'eth-units') {
		const units = tool.fields[1][1] as string[];
		const unit = values[1];
		if (!units.includes(unit)) throw Error('unit');
		const base = get(0, precision[unit], true).times(new Amount(scale(precision[unit])));
		return units.map((u) =>
			row('amount', base.over(new Amount(scale(precision[u]))), u, precision[u])
		);
	}
	if (slug === 'bitcoin-fee') {
		const raw = get(0, 0).times(get(1, 8, true));
		const sat = new Amount((raw.n + raw.d - 1n) / raw.d);
		const btc = sat.over(new Amount(scale(8)));
		return [row('fee', sat, 'sat', 0), row('fee', btc, 'BTC'), row('fee', btc.times(get(2)))];
	}
	if (slug === 'ethereum-gas') {
		const wei = get(0, 0)
			.times(get(1, 9, true))
			.times(new Amount(scale(9)));
		const eth = wei.over(new Amount(scale(18)));
		return [row('fee', eth, 'ETH', 18), row('fee', wei, 'Wei', 0), row('fee', eth.times(get(2)))];
	}
	if (slug === 'profit') {
		const amount = get(0);
		const cost = amount.times(get(1)).add(get(3, 18, true));
		const gain = amount
			.times(get(2, 18, true))
			.minus(get(4, 18, true))
			.minus(cost);
		return [
			row('net', gain),
			row('returnRate', gain.over(cost).times(hundred), '%', 4),
			row('cost', cost)
		];
	}
	if (slug === 'dca') {
		const prices = values[1].trim().split(/\r?\n/);
		if (prices.length > 50) throw Error('count');
		const each = get(0);
		const amount = prices.reduce(
			(total, price) => total.add(each.over(number(price))),
			new Amount(0n)
		);
		const cost = each.add(get(3, 18, true)).times(new Amount(BigInt(prices.length)));
		return [
			row('amount', amount, '', 18),
			row('cost', cost),
			row('average', cost.over(amount)),
			row('net', amount.times(get(2, 18, true)).minus(cost))
		];
	}
	if (slug === 'staking') {
		const cut = get(3, 18, true);
		if (cut.n > 100n * cut.d) throw Error('percent');
		const rewards = get(0)
			.times(get(1, 18, true))
			.times(get(2, 0))
			.over(new Amount(36500n))
			.times(hundred.minus(cut))
			.over(hundred);
		return [row('reward', rewards, '', 18), row('worth', rewards.times(get(4, 18, true)))];
	}
	if (slug === 'mining') {
		const revenue = get(0, 18, true).times(get(1, 18, true));
		const electricity = get(2, 18, true)
			.times(new Amount(24n, 1000n))
			.times(get(3, 18, true));
		return [
			row('dailyNet', revenue.minus(electricity).minus(get(4, 18, true))),
			row('revenue', revenue),
			row('electricity', electricity)
		];
	}
	throw Error('tool');
}
