import { error } from '@sveltejs/kit';
import { editions, localized } from './language';
export const entries = () => editions.filter(([code]) => code !== 'en').map(([lang]) => ({ lang }));
export function load({ params }: { params: { lang: string } }) {
	const lang = localized(params.lang);
	if (lang === 'en') error(404);
	return { lang };
}
