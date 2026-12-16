import { error } from '@sveltejs/kit';
import { localized } from '../tools/language';
import { isSlug } from './catalog';

export function loadCrypto({ slug, lang }: { slug: string; lang?: string }) {
	const code = localized(lang ?? 'en');
	if (!isSlug(slug) || (lang !== undefined && code === 'en')) error(404, 'Tool not found');
	return { slug, lang: code };
}
