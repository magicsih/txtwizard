import { writable, derived } from 'svelte/store';
import type en from './ui/en.json';
export type Pack = typeof en;
export const languages = {
	en: 'English',
	ko: '한국어',
	ja: '日本語',
	zh: '中文',
	es: 'Español',
	fr: 'Français',
	pt: 'Português',
	ru: 'Русский',
	de: 'Deutsch',
	it: 'Italiano',
	hi: 'हिन्दी',
	id: 'Bahasa Indonesia',
	tr: 'Türkçe',
	vi: 'Tiếng Việt',
	pl: 'Polski',
	ar: 'العربية'
};
export type Language = keyof typeof languages;
const files = import.meta.glob<Pack>('./ui/*.json', { eager: true, import: 'default' });
export const packs = Object.fromEntries(
	Object.keys(languages).map((code) => [code, files['./ui/' + code + '.json']])
) as Record<Language, Pack>;
export function language(value: string) {
	const code = value.toLowerCase().split(/[-_]/)[0];
	return Object.hasOwn(languages, code) ? (code as Language) : 'en';
}
const key = 'txtwizard.language';
let current: Language | undefined;
export const active = writable<Language>('en');
export const ui = derived(active, (code) => packs[code]);
export function preference() {
	if (current) return current;
	try {
		const code = localStorage.getItem(key);
		if (code) return language(code);
	} catch {
		/* use the browser language */
	}
	return language(navigator.language);
}
export function choose(value: string) {
	current = language(value);
	active.set(current);
	try {
		localStorage.setItem(key, current);
	} catch {
		/* use the current tab */
	}
}
export function categoryName(pack: Pack, id: string) {
	return pack[id === 'print' ? 'printables' : (id as keyof Pack)];
}
export function total(label: string, n: number, code: string) {
	return label.replace('{n}', n.toLocaleString(code));
}
