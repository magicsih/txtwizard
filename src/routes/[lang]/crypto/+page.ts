import { error } from '@sveltejs/kit';
import { editions, localized } from '$lib/tools/language';
import type { PageLoad } from './$types';
export const entries = () => editions.filter(([lang]) => lang !== 'en').map(([lang]) => ({ lang }));
export const load: PageLoad = ({ params }) => {
	const lang = localized(params.lang);
	if (lang === 'en') error(404, 'Page not found');
	return { lang };
};
