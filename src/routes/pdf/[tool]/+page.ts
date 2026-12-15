import { pdfTools } from '$lib/tools/catalog';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => pdfTools.map((d) => ({ tool: d.id }));
export const load: PageLoad = ({ params }) => {
	const tool = pdfTools.find((d) => d.id === params.tool);
	if (!tool) error(404);
	return tool;
};
