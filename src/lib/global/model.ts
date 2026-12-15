export type Field = [
	label: string,
	initial: string,
	options?: string[] | 'text' | 'area' | 'date' | 'color'
];

export interface Utility {
	id: string;
	category: string;
	group: string;
	title: string;
	description: string;
	guide: string;
	fields: Field[];
	run: (values: string[], locale: string) => string | Promise<string>;
	expected: string;
}
