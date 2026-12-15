import type { Utility } from '../model';

type Kind =
	| 'amount'
	| 'positive'
	| 'percentage'
	| 'change'
	| 'count'
	| 'total'
	| 'months'
	| 'years';
type Input = [label: string, example: number, kind?: Kind];
type Unit =
	| 'USD'
	| '%'
	| 'months'
	| 'days'
	| 'units'
	| 'clicks'
	| 'customers'
	| '×'
	| 'points'
	| 'leads'
	| 'visits';
export type Row = [label: string, value: number, unit: Unit, digits?: number];

export function check(condition: boolean, message: string): asserts condition {
	if (!condition) throw Error(message);
}

function parse(value: string, [label, , kind = 'amount']: Input) {
	const n = Number(value);
	check(
		typeof value === 'string' &&
			value.trim() !== '' &&
			Number.isFinite(n) &&
			n <= 1e12 &&
			n >= (kind === 'change' ? -99.99 : 0),
		'Enter a valid number for ' + label + '.'
	);
	if (kind === 'count' || kind === 'total' || kind === 'months' || kind === 'years')
		check(Number.isInteger(n), label + ' must be a whole number.');
	if (kind === 'positive' || kind === 'total' || kind === 'months' || kind === 'years')
		check(n > 0, label + ' must be greater than zero.');
	if (kind === 'percentage') check(n <= 100, label + ' cannot exceed 100%.');
	if (kind === 'change') check(n <= 1000, label + ' must be between −99.99% and 1,000%.');
	if (kind === 'months') check(n <= 1200, 'Use a period of up to 1,200 months.');
	if (kind === 'years') check(n <= 100, 'Use a period of up to 100 years.');
	return n;
}

function render([label, n, unit, digits = 2]: Row, locale: string) {
	check(
		Number.isFinite(n) && Math.abs(n) <= Number.MAX_SAFE_INTEGER / 10 ** digits,
		'The result is too large. Try smaller inputs.'
	);
	const rounded = Math.abs(n) < 0.5 / 10 ** digits ? 0 : n;
	const formatted = new Intl.NumberFormat(locale, {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(rounded);
	const suffix =
		n === 1 && ['months', 'days', 'units', 'visits', 'leads', 'clicks', 'customers'].includes(unit)
			? unit.slice(0, -1)
			: unit;
	return label + ': ' + formatted + (unit === '%' || unit === '×' ? '' : ' ') + suffix;
}

export function section(category: string, group: string) {
	return (
		id: string,
		title: string,
		description: string,
		guide: string,
		inputs: Input[],
		expected: string,
		calculate: (values: number[]) => Row[]
	): Utility => ({
		id,
		category,
		group,
		title,
		description,
		guide,
		fields: inputs.map(([label, example]) => [label, String(example)]),
		expected,
		run(values, locale) {
			check(values.length === inputs.length, 'Complete all fields.');
			return calculate(inputs.map((field, i) => parse(values[i], field)))
				.map((row) => render(row, locale))
				.join('\n');
		}
	});
}
