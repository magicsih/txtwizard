import { units } from './units';
import { everyday } from './everyday';
import { random } from './random';
import { commerce } from './commerce';
export const utilities = [
	...units,
	...everyday,
	...random,
	...commerce.map((tool) => (tool.category === 'business' ? { ...tool, category: 'calc' } : tool))
];
