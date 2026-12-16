import { copy } from '$lib/tools/language';
import { load as edition } from '$lib/tools/edition-load';
import type { PageLoad } from './$types';
export { entries } from '$lib/tools/edition-load';
export const load: PageLoad = (event) => {
	const { lang } = edition(event);
	return { lang, labels: copy[lang] };
};
