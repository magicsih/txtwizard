import { utilities } from '$lib/global';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => utilities.map(({ id }) => ({ slug: id }));
export const load: PageLoad = ({ params }) => {
	const index = utilities.findIndex((u) => u.id === params.slug);
	if (index < 0) error(404, 'Tool not found');
	return { index };
};
