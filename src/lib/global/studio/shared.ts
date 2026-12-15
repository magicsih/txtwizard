import type { Field, Utility } from '../model';

export function requireValue(ok: unknown): asserts ok {
	if (!ok) throw Error('Check the input format and limits in the guide.');
}
export function define(category: string, group: string) {
	return (
		id: string,
		title: string,
		description: string,
		guide: string,
		fields: Field[],
		expected: string,
		run: Utility['run']
	): Utility => ({
		id,
		title,
		category,
		group,
		description,
		guide,
		fields,
		expected,
		run(values, locale) {
			requireValue(values.length === fields.length);
			for (const [i, v] of values.entries()) {
				const type = fields[i][2];
				requireValue(v.length <= 50000 && v.trim());
				if (Array.isArray(type)) requireValue(type.includes(v));
			}
			return run(values, locale);
		}
	});
}
export function input(label: string, initial: string, type: Field[2] = 'text'): Field {
	return [label, initial, type];
}
export function area(label: string, initial: string): Field {
	return input(label, initial, 'area');
}
export function choice(label: string, ...options: string[]): Field {
	return input(label, options[0], options);
}
export function numeric(label: string, initial: number): Field {
	return [label, String(initial)];
}
export function number(s: string, min = 0, max = 1e9) {
	const x = Number(s);
	requireValue(s.trim() && Number.isFinite(x) && x >= min && x <= max);
	return x;
}
export function integer(s: string, min = 1, max = 10000) {
	const x = number(s, min, max);
	requireValue(Number.isInteger(x));
	return x;
}
export function formatter(locale: string, places = 3) {
	return new Intl.NumberFormat(locale, { maximumFractionDigits: places }).format;
}
export function lines(s: string) {
	const list = s
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
	requireValue(list.length && list.length <= 2000);
	return list;
}
export function parts(s: string, count: number) {
	const values = s.split('|').map((v) => v.trim());
	requireValue(values.length === count && values.every(Boolean));
	return values;
}
export function join(list: string[]) {
	return list.join('\n') || 'No items found.';
}
