import { units } from './units';
import { everyday } from './everyday';
import { random } from './random';
import { commerce } from './commerce';
import { studio } from './studio';
export const utilities = [
	...units,
	...studio.map((t) => (t.category === 'coding' ? { ...t, category: 'dev' } : t)),
	...everyday,
	...random,
	...commerce.map((tool) => (tool.category === 'business' ? { ...tool, category: 'calc' } : tool))
];
