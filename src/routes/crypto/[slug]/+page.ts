import { slugs } from '$lib/crypto/catalog';
import { loadCrypto } from '$lib/crypto/load';
import type { PageLoad } from './$types';
export const entries = () => slugs.map((slug) => ({ slug }));
export const load: PageLoad = ({ params }) => loadCrypto(params);
