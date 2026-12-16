import type { Language } from '../i18n/ui';
import names from './names.json';

export const groups = {
	addresses: ['bitcoin-address', 'ethereum-address', 'ethereum-checksum', 'public-key-to-address'],
	fees: ['btc-satoshi', 'eth-units', 'bitcoin-fee', 'ethereum-gas'],
	scenarios: ['profit', 'dca', 'staking', 'mining'],
	security: [
		'quantum-risk',
		'public-key-exposure',
		'bitcoin-address-type',
		'quantum-security-guide',
		'post-quantum-algorithms'
	]
} as const;
export const sections = Object.keys(groups) as (keyof typeof groups)[];
export const slugs = Object.values(groups).flat();
export type Slug = (typeof slugs)[number];
export function isSlug(value: string): value is Slug {
	return slugs.some((s) => s === value);
}
export const cryptoPaths = slugs.map((slug) => `/crypto/${slug}` as const);
export function sectionOf(slug: Slug) {
	return sections.find((key) => groups[key].some((s) => s === slug))!;
}
export function groupName(name: string, lang: Language) {
	const key = sections.find((k) => names.en[k] === name);
	return key ? names[lang][key] : name;
}
export function title(slug: Slug, lang: Language) {
	return names[lang][slug];
}
export function cryptoTool(slug: Slug, lang: Language) {
	const prefix = lang === 'en' ? '' : '/' + lang;
	return {
		href: prefix + '/crypto/' + slug,
		title: title(slug, lang),
		description: names[lang][sectionOf(slug)]
	};
}
export const cryptoCategory = {
	id: 'crypto',
	name: 'Crypto',
	description: 'Check public addresses, convert units and explore quantum security.',
	groups: sections.map((key) => ({
		name: names.en[key],
		tools: groups[key].map((slug) => ({ ...cryptoTool(slug, 'en'), key: undefined }))
	}))
};
