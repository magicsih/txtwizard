import { creative } from '../global/creative';
import { developers, images, pdfTools, finance, printable, daily } from './catalog';
import { utilities } from '../global/index';
import { calculators } from './business';
import en from '../i18n/locales/en.json';
import { editions, localePath } from './language';

export type Tool = { href: string; title: string; description: string; key?: string };
function legacy(path: string, key: keyof typeof en, description: string): Tool {
	return { href: '/' + path, key, title: en[key], description };
}
function group(name: string, items: Tool[]) {
	return {
		name,
		tools: items.map(({ href, title, description, key }) => ({ href, title, description, key }))
	};
}
function subset(items: (Tool & { id: string })[], ids: string) {
	return ids.split(' ').map((id) => items.find((t) => t.id === id)!);
}
export const categories = [
	{
		id: 'dev',
		name: 'Developer',
		description: 'Format JSON, decode tokens and compare text.',
		groups: [
			group('Security', [
				legacy('jwt', 'jwt', 'Inspect JSON Web Tokens.'),
				legacy('encryption', 'encryption', 'Encrypt a message.'),
				legacy('decryption', 'decryption', 'Decrypt a message.'),
				legacy('hashing', 'hashing', 'Compute a text digest.'),
				legacy('key-generation', 'keygen', 'Generate cryptographic keys.'),
				legacy('password-generator', 'password-generator', 'Create a random password.')
			]),
			group('Text & encoding', [
				legacy('compression', 'compression', 'Compress text with GZIP.'),
				legacy('encoding-decoding', 'encoding', 'Encode and decode Base64 and URLs.'),
				legacy('smart-decoder', 'smart-decoder', 'Identify encoded text.'),
				legacy('comparison', 'comparison', 'Find differences between texts.'),
				legacy('analyzer', 'analyzer', 'Analyze text and count characters.'),
				legacy('qrcode', 'qr-code-gen', 'Make a QR code.')
			]),
			group('Data formats', [
				legacy('json', 'json-tool', 'Format and validate JSON.'),
				...subset(developers, 'json-repair json-csv csv-json json-yaml yaml-json typescript')
			]),
			group('Code & time', [
				legacy('minifier', 'code-minifier', 'Minify source code.'),
				legacy('regex', 'regex-tool', 'Test regular expressions.'),
				legacy('timestamp', 'timestamp-tool', 'Convert Unix timestamps.'),
				...subset(developers, 'sql logs cron regex uuid')
			])
		]
	},
	{
		id: 'images',
		name: 'Images',
		description: 'Resize photos, convert formats and create icons.',
		groups: [
			group(
				'Convert',
				subset(images, 'heic-jpg webp-png png-jpg svg-png image-base64 base64-image')
			),
			group('Edit & export', subset(images, 'compress resize remove-exif favicon app-icons'))
		]
	},
	{
		id: 'pdf',
		name: 'PDF',
		description: 'Combine files, split pages or change their order.',
		groups: [group('Documents', pdfTools)]
	},
	{
		id: 'calc',
		name: 'Calculators',
		description: 'Estimate costs, revenue, savings and working hours.',
		groups: [
			group(
				'Sales & marketing',
				subset(calculators, 'selling-fees margin break-even roas cpm cpc ad-budget')
			),
			group(
				'Subscriptions & cloud',
				subset(calculators, 'mrr arr churn ltv compute storage bandwidth')
			),
			group('Work & media', [
				legacy('date-calculator', 'date-calculator', 'Count days between dates.'),
				...subset(calculators, 'hourly quote video-revenue video-size work-hours app-revenue')
			])
		]
	},
	{
		id: 'print',
		name: 'Printables',
		description: 'Print calendars, worksheets and blank paper.',
		groups: [
			group('Planning & paper', subset(printable, 'calendar planner checklist graph lined')),
			group('Learning & games', subset(printable, 'sudoku words math handwriting bingo'))
		]
	},
	{
		id: 'play',
		name: 'Puzzles',
		description: 'Try a fresh Sudoku or word puzzle every day.',
		groups: [group('Daily challenges', daily)]
	}
];

const extra = [
	['units', 'Unit converters', 'Convert measurements from length and temperature to data rates.'],
	['everyday', 'Everyday math', 'Plan a trip, split a bill or estimate materials.'],
	['random', 'Random picks', 'Draw names, roll dice and divide teams.'],
	['finance', 'Finance', 'Compare savings, loans and household budgeting scenarios.'],
	[
		'marketing',
		'Marketing & SEO',
		'Analyze campaigns, measure conversions and prepare search snippets.'
	],
	['text', 'Text & documents', 'Clean up paragraphs, format lists and edit Markdown.'],
	['design', 'Design', 'Check contrast, build palettes and size a layout.'],
	['productivity', 'Productivity', 'Plan a meeting, organize work and set priorities.']
];
for (const [id, name, description] of extra)
	categories.push({
		id,
		name,
		description,
		groups: id === 'finance' ? [group('Planning', finance)] : []
	});
const creativeCategories = { photos: 'images', documents: 'pdf', learn: 'print', puzzles: 'play' };
const additions = [
	...utilities.map(({ category, title, group, id, description }) => ({
		category,
		title,
		group,
		description,
		href: '/tools/' + id
	})),
	...creative.map((t) => ({ ...t, category: creativeCategories[t.category] }))
];
for (const u of additions) {
	const category = categories.find((c) => c.id === u.category)!;
	let section = category.groups.find((g) => g.name === u.group);
	if (!section) {
		section = group(u.group, []);
		category.groups.push(section);
	}
	section.tools.push({
		title: u.title,
		description: u.description,
		href: u.href,
		key: undefined
	});
}
export type Category = (typeof categories)[number];
export const tools: Tool[] = categories.flatMap((c) => c.groups.flatMap((g) => g.tools));
const byPath = new Map(tools.map((t) => [t.href, t]));
export function fromPaths(paths: string[]) {
	return paths.flatMap((p) => byPath.get(p) ?? []);
}
export const popular = fromPaths([
	'/compression',
	'/key-generation',
	'/decryption',
	'/json',
	'/images/resize',
	'/pdf/merge'
]);
export function canonical(path: string) {
	path = path.replace(/\/$/, '');
	if (editions.some(([code]) => localePath(code) === path)) return '/compression';
	return byPath.get(path)?.href;
}
export function search(
	query: string,
	label: (k: string) => string = () => '',
	categoryLabel: (id: string) => string = () => ''
) {
	const terms = query.trim().toLowerCase().replaceAll('jpeg', 'jpg').split(/\s+/);
	return categories.flatMap((c) =>
		c.groups
			.flatMap((g) => g.tools)
			.filter((t) => {
				const text = [
					c.name,
					categoryLabel(c.id),
					t.title,
					t.description,
					t.href,
					t.key && label(t.key)
				]
					.join(' ')
					.toLowerCase()
					.replaceAll('jpeg', 'jpg');
				return terms.every((term) => text.includes(term));
			})
	);
}
export function historyPaths(path: string, previous: string[]) {
	return [path, ...previous.filter((p) => p !== path)].slice(0, 5);
}
export function readPaths(read: () => string | null): string[] {
	try {
		const paths = JSON.parse(read() ?? '[]');
		if (Array.isArray(paths)) return [...new Set<string>(paths.filter((p) => byPath.has(p)))];
	} catch {
		/* Storage may be blocked or malformed. */
	}
	return [];
}
