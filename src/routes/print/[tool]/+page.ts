import { printable } from '$lib/tools/catalog';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => printable.map((d) => ({ tool: d.id }));
export const load: PageLoad = ({ params }) => {
	const tool = printable.find((d) => d.id === params.tool);
	if (!tool) error(404);
	return tool;
};
