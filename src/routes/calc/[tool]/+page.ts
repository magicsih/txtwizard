import { calculators } from '$lib/tools/business';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
export const entries = () => calculators.map((c) => ({ tool: c.id }));
export const load: PageLoad = ({ params }) => {
	const index = calculators.findIndex((c) => c.id === params.tool);
	if (index < 0) error(404);
	return { index };
};
