import { creative } from '$lib/global/creative';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => creative.map((tool) => ({ slug: tool.id }));
export const load: PageLoad = ({ params }) => {
	const tool = creative.find((t) => t.id === params.slug);
	if (!tool) error(404, 'Tool not found');
	return tool;
};
