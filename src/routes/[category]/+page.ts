import { categories } from '$lib/tools/directory';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => categories.map((c) => ({ category: c.id }));
export const load: PageLoad = ({ params }) => {
	const category = categories.find((c) => c.id === params.category);
	if (!category) error(404, 'Category not found');
	return { category };
};
