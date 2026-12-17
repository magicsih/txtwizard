import { categories } from '$lib/tools/directory';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
// Crypto has its own page in each language.
const listed = categories.filter((c) => c.id !== 'crypto');
export const entries = () => listed.map((c) => ({ category: c.id }));
export const load: PageLoad = ({ params }) => {
	const category = listed.find((c) => c.id === params.category);
	if (!category) error(404, 'Category not found');
	return { category };
};
