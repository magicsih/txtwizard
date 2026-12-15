import type { Utility, Field } from './model';
import { format } from './units';
function requireValid(ok: boolean) {
	if (!ok) throw Error();
}
function positive(...nums: number[]) {
	requireValid(nums.every((n) => n > 0));
}
function count(...nums: number[]) {
	positive(...nums);
	requireValid(nums.every(Number.isSafeInteger));
}
function date(s: string) {
	const d = new Date(s + 'T00:00:00Z');
	requireValid(d.toISOString().slice(0, 10) === s);
	return d;
}
function calculator(
	group: string,
	id: string,
	title: string,
	fields: Field[],
	description: string,
	guide: string,
	expected: string,
	fn: (v: number[]) => Record<string, number>
): Utility {
	return {
		group,
		id,
		category: 'everyday',
		title,
		description,
		guide,
		expected,
		fields,
		run: (args, locale) => {
			const numbers = args.map((val, i) =>
				fields[i][2] === 'date' ? date(val).getTime() : Number(val)
			);
			requireValid(numbers.every(Number.isFinite));
			const result = fn(numbers);
			return Object.entries(result)
				.map(([k, v]) => k + ' · ' + format(v, locale))
				.join('\n');
		}
	};
}
const shop = 'Shopping & travel',
	home = 'At home',
	math = 'Numbers & shapes',
	dates = 'Dates & events';
const day = 86400000;
export const everyday: Utility[] = [
	calculator(
		shop,
		'discount',
		'Discount calculator',
		[
			['Original price', '80'],
			['Discount (%)', '25']
		],
		'See your savings and final purchase price.',
		'Multiply the price by the discount divided by 100, then subtract the savings. Excludes tax.',
		'Pay · 60',
		([p, d]) => {
			requireValid(p >= 0 && d >= 0 && d <= 100);
			return { Pay: p * (1 - d / 100), Save: (p * d) / 100 };
		}
	),
	calculator(
		shop,
		'tip',
		'Tip & bill split',
		[
			['Bill', '90'],
			['Tip (%)', '20'],
			['People', '3']
		],
		'Split a restaurant bill including a tip.',
		'Tip applies to the full bill. Divide the total equally and adjust for rounding when paying.',
		'Per person · 36',
		([b, t, n]) => {
			count(n);
			requireValid(b >= 0 && t >= 0);
			return {
				Tip: (b * t) / 100,
				Total: b * (1 + t / 100),
				'Per person': (b * (1 + t / 100)) / n
			};
		}
	),
	calculator(
		shop,
		'unit-price',
		'Unit price comparison',
		[
			['Price A', '6'],
			['Quantity A', '3'],
			['Price B', '9'],
			['Quantity B', '6']
		],
		'Compare packs of different sizes.',
		'Use the same quantity unit for each pack. The lower price per unit is the better deal.',
		'B per unit · 1.5',
		([a, b, c, d]) => {
			positive(b, d);
			requireValid(a >= 0 && c >= 0);
			return {
				'A per unit': a / b,
				'B per unit': c / d,
				'Difference per unit': Math.abs(a / b - c / d)
			};
		}
	),
	calculator(
		shop,
		'coupon',
		'Coupon comparison',
		[
			['Cart price', '150'],
			['Coupon A (%)', '10'],
			['Coupon B (fixed)', '20']
		],
		'Compare a fixed coupon against a percentage discount.',
		'Apply one coupon at a time. A fixed discount cannot reduce the total below zero.',
		'With B · 130',
		([p, a, b]) => {
			requireValid(p >= 0 && a >= 0 && a <= 100 && b >= 0);
			return { 'With A': p * (1 - a / 100), 'With B': Math.max(0, p - b) };
		}
	),
	calculator(
		shop,
		'fuel-trip',
		'Road trip fuel cost',
		[
			['Distance (km)', '500'],
			['Litres per 100 km', '8'],
			['Price per litre', '1.5'],
			['Travelers', '2']
		],
		'Budget fuel for a shared road trip.',
		'Multiply distance by litres per 100 km and divide by 100. Add the return leg to distance if needed.',
		'Total cost · 60',
		([d, r, p, n]) => {
			positive(d, r, p);
			count(n);
			return {
				Litres: (d * r) / 100,
				'Total cost': (d * r * p) / 100,
				'Per person': (d * r * p) / 100 / n
			};
		}
	),
	calculator(
		shop,
		'pace',
		'Running pace',
		[
			['Distance (km)', '5'],
			['Duration (minutes)', '30']
		],
		'Find average pace, speed and a projected 10 km time.',
		'Divide time by distance. The projection assumes a constant pace. Decimal minutes use 60 seconds per unit.',
		'Minutes per km · 6',
		([d, t]) => {
			positive(d, t);
			return { 'Minutes per km': t / d, 'km/h': (60 * d) / t, '10 km minutes': (10 * t) / d };
		}
	),
	calculator(
		shop,
		'journey-time',
		'Journey time',
		[
			['Distance (km)', '300'],
			['Speed (km/h)', '75'],
			['Breaks (minutes)', '30']
		],
		'Estimate travel time with stops.',
		'Travel hours equal distance divided by average moving speed. Breaks are added in minutes.',
		'Total minutes · 270',
		([d, v, t]) => {
			positive(d, v);
			requireValid(t >= 0);
			return { 'Moving minutes': (60 * d) / v, 'Total minutes': (60 * d) / v + t };
		}
	),
	calculator(
		home,
		'paint',
		'Paint estimator',
		[
			['Wall area (m²)', '60'],
			['Openings (m²)', '10'],
			['Coats', '2'],
			['Coverage (m²/L)', '10']
		],
		'Estimate litres of paint for a room.',
		'Remove windows and doors, multiply by coats, then divide by the stated product coverage.',
		'Litres · 10',
		([a, b, c, d]) => {
			positive(a, d);
			count(c);
			requireValid(b >= 0 && b <= a);
			return { Litres: ((a - b) * c) / d };
		}
	),
	calculator(
		home,
		'tiles',
		'Floor tile count',
		[
			['Area (m²)', '12'],
			['Tile width (cm)', '30'],
			['Tile length (cm)', '40'],
			['Waste (%)', '10']
		],
		'Plan tile quantities with a cutting allowance.',
		'Divide floor area by tile area, include the waste allowance and round up to whole tiles.',
		'Tiles · 110',
		([a, w, h, r]) => {
			positive(a, w, h);
			requireValid(r >= 0);
			return { Tiles: Math.ceil((a * 100 * (100 + r)) / (w * h)) };
		}
	),
	calculator(
		home,
		'recipe',
		'Recipe scaling',
		[
			['Original servings', '4'],
			['New servings', '10'],
			['Ingredient quantity', '150']
		],
		'Resize an ingredient for more or fewer servings.',
		'Use the original unit. Scaling seasonings and cooking times may require separate adjustments.',
		'New quantity · 375',
		([a, b, c]) => {
			positive(a, b, c);
			return { Multiplier: b / a, 'New quantity': (c * b) / a };
		}
	),
	calculator(
		home,
		'appliance',
		'Appliance energy use',
		[
			['Power (W)', '100'],
			['Hours per day', '6'],
			['Price per kWh', '0.2']
		],
		'Estimate energy use and cost for 30 days.',
		'Multiply watts by total operating hours and divide by 1,000. Variable loads can change the actual bill.',
		'kWh · 18',
		([w, h, p]) => {
			positive(w);
			requireValid(h >= 0 && h <= 24 && p >= 0);
			return { kWh: w * h * 0.03, Cost: w * h * 0.03 * p };
		}
	),
	calculator(
		home,
		'garden',
		'Garden soil calculator',
		[
			['Length (m)', '3'],
			['Width (m)', '2'],
			['Depth (cm)', '10'],
			['Bag volume (L)', '40']
		],
		'Calculate soil volume and bags for a raised bed.',
		'Multiply the dimensions in metres. One cubic metre is 1,000 litres. Whole bags are rounded up.',
		'Bags · 15',
		([a, b, c, d]) => {
			positive(a, b, c, d);
			return { Litres: a * b * c * 10, Bags: Math.ceil((a * b * c * 10) / d) };
		}
	),
	calculator(
		home,
		'tank',
		'Cylinder capacity',
		[
			['Inner diameter (cm)', '40'],
			['Fill height (cm)', '50']
		],
		'Estimate the capacity of an upright cylindrical tank.',
		'Multiply the circular base area by height and divide cubic centimetres by 1,000.',
		'Litres · 62.83',
		([d, h]) => {
			positive(d, h);
			return { Litres: (Math.PI * d * d * h) / 4000 };
		}
	),
	calculator(
		math,
		'percentage',
		'Percentage calculator',
		[
			['Part', '45'],
			['Whole', '180']
		],
		'Find the share of a total as a percentage.',
		'Divide the part by the nonzero whole and multiply by 100.',
		'Percent · 25',
		([a, b]) => ({ Percent: (100 * a) / b })
	),
	calculator(
		math,
		'change',
		'Percentage change',
		[
			['Before', '80'],
			['After', '100']
		],
		'Measure relative growth or decline.',
		'Divide the difference by the positive starting value, then multiply by 100.',
		'Change (%) · 25',
		([a, b]) => {
			positive(a);
			return { Difference: b - a, 'Change (%)': (100 * (b - a)) / a };
		}
	),
	calculator(
		math,
		'ratio',
		'Simplify a ratio',
		[
			['First integer', '42'],
			['Second integer', '56']
		],
		'Reduce two positive integers to their simplest ratio.',
		'Divide both terms by their greatest common divisor using Euclid’s algorithm.',
		'First · 3',
		([a, b]) => {
			count(a, b);
			let x = a,
				y = b;
			while (y) [x, y] = [y, x % y];
			return { First: a / x, Second: b / x, Divisor: x };
		}
	),
	calculator(
		math,
		'weighted',
		'Weighted grade',
		[
			['Score A', '85'],
			['Weight A', '2'],
			['Score B', '100'],
			['Weight B', '1']
		],
		'Combine two grades with different weights.',
		'Multiply each score by its weight and divide the sum by total weight.',
		'Average · 90',
		([a, w, b, v]) => {
			positive(w, v);
			return { Average: (a * w + b * v) / (w + v) };
		}
	),
	calculator(
		math,
		'right-triangle',
		'Right triangle solver',
		[
			['Leg A', '3'],
			['Leg B', '4']
		],
		'Calculate the hypotenuse and area from two legs.',
		'The hypotenuse is the square root of the sum of squared legs. Use matching units.',
		'Hypotenuse · 5',
		([a, b]) => {
			positive(a, b);
			return { Hypotenuse: Math.hypot(a, b), Area: (a * b) / 2 };
		}
	),
	calculator(
		math,
		'circle',
		'Circle measurements',
		[['Radius', '5']],
		'Get diameter, circumference and area from a radius.',
		'Circumference is twice π times the radius. Area is π times the squared radius.',
		'Area · 78.53',
		([r]) => {
			positive(r);
			return { Diameter: r * 2, Circumference: 2 * Math.PI * r, Area: Math.PI * r * r };
		}
	),
	calculator(
		math,
		'quadratic',
		'Quadratic equation solver',
		[
			['a', '1'],
			['b', '-5'],
			['c', '6']
		],
		'Find the real roots of ax² + bx + c = 0.',
		'Enter nonzero a and coefficients with a nonnegative discriminant. Complex roots are excluded.',
		'Root A · 3',
		([a, b, c]) => {
			const d = b * b - 4 * a * c;
			requireValid(a !== 0 && d >= 0);
			const q = -0.5 * (b + (b >= 0 ? 1 : -1) * Math.sqrt(d));
			return { 'Root A': q / a, 'Root B': q ? c / q : 0 };
		}
	),
	calculator(
		dates,
		'age',
		'Age calculator',
		[
			['Date of birth', '2000-06-15', 'date'],
			['As of', '2026-06-14', 'date']
		],
		'Count completed years and elapsed days.',
		'Use calendar dates. A February 29 birthday advances on March 1 in a non-leap year.',
		'Years · 25',
		([a, b]) => {
			requireValid(b >= a);
			const x = new Date(a),
				y = new Date(b);
			return {
				Years:
					y.getUTCFullYear() -
					x.getUTCFullYear() -
					Number(y.toISOString().slice(5, 10) < x.toISOString().slice(5, 10)),
				Days: (b - a) / day
			};
		}
	),
	calculator(
		dates,
		'weekdays',
		'Weekday counter',
		[
			['First day', '2026-01-05', 'date'],
			['Last day', '2026-01-11', 'date']
		],
		'Count weekdays and weekend days in an inclusive range.',
		'Monday to Friday count as weekdays. Public holidays are not subtracted.',
		'Weekdays · 5',
		([a, b]) => {
			requireValid(b >= a);
			const n = (b - a) / day + 1;
			let days = 5 * Math.floor(n / 7);
			for (let i = 0; i < n % 7; i++) days += Number((new Date(a).getUTCDay() + i + 6) % 7 < 5);
			return { Weekdays: days, 'Weekend days': n - days };
		}
	),
	calculator(
		dates,
		'seating',
		'Event seating plan',
		[
			['Guests', '82'],
			['Seats per table', '8']
		],
		'Balance guests across tables.',
		'Calculate the smallest table count, then distribute remaining guests one per table.',
		'Tables · 11',
		([g, s]) => {
			count(g, s);
			const t = Math.ceil(g / s);
			return {
				Tables: t,
				'Base guests per table': Math.floor(g / t),
				'Tables with one extra guest': g % t
			};
		}
	),
	calculator(
		dates,
		'round-robin',
		'Tournament schedule size',
		[
			['Players', '8'],
			['Minutes per match', '15'],
			['Matches per pair', '1']
		],
		'Estimate matches and total court time for a round robin.',
		'Every unique pair plays the selected number of matches. Serial court time excludes breaks.',
		'Matches · 28',
		([n, t, r]) => {
			count(n, r);
			positive(t);
			requireValid(n > 1);
			const matches = (n * (n - 1) * r) / 2;
			return { Matches: matches, 'Court hours': (matches * t) / 60 };
		}
	)
];
