import { copy } from '$lib/tools/language';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => Object.keys(copy).map((lang) => ({ lang }));
export const load: PageLoad = ({ params }) => {
	if (!Object.hasOwn(copy, params.lang)) error(404);
	const lang = params.lang as keyof typeof copy;
	return { lang, labels: copy[lang] };
};
