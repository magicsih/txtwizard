import { finance } from '$lib/tools/catalog';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => finance.map((d) => ({ tool: d.id }));
export const load: PageLoad = ({ params }) => {
	const tool = finance.find((d) => d.id === params.tool);
	if (!tool) error(404);
	return tool;
};
