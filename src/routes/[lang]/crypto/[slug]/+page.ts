import { slugs } from '$lib/crypto/catalog';
import { loadCrypto } from '$lib/crypto/load';
import { editions } from '$lib/tools/language';
import type { PageLoad } from './$types';
export const entries = () =>
	editions
		.filter(([lang]) => lang !== 'en')
		.flatMap(([lang]) => slugs.map((slug) => ({ lang, slug })));
export const load: PageLoad = ({ params }) => loadCrypto(params);
