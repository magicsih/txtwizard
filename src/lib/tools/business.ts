type Field = [string, number];
function calc(
	id: string,
	title: string,
	unit: string,
	fields: Field[],
	description: string,
	compute: (values: number[]) => number
) {
	return { id, title, unit, fields, description, compute, href: '/calc/' + id };
}
export const calculators = [
	calc(
		'selling-fees',
		'Selling fees',
		'$',
		[
			['Sale ($)', 100],
			['Fee (%)', 2.9],
			['Fixed fee ($)', 0.3]
		],
		'Sale × fee rate + flat fee per transaction.',
		([s, r, f]) => (s * r) / 100 + f
	),
	calc(
		'margin',
		'Gross profit margin',
		'%',
		[
			['Revenue ($)', 100],
			['Direct cost ($)', 60]
		],
		'Revenue less direct cost, divided by revenue.',
		([r, c]) => ((r - c) * 100) / r
	),
	calc(
		'break-even',
		'Break-even point',
		'units',
		[
			['Fixed costs ($)', 1000],
			['Unit price ($)', 50],
			['Cost per unit ($)', 30]
		],
		'Fixed costs divided by unit contribution, rounded up to a whole sale.',
		([f, p, c]) => (p <= c ? NaN : Math.ceil(f / (p - c)))
	),
	calc(
		'roas',
		'Return on ad spend',
		'×',
		[
			['Attributed revenue ($)', 4000],
			['Spend ($)', 1000]
		],
		'Revenue attributed to ads divided by campaign spend.',
		([r, s]) => r / s
	),
	calc(
		'cpm',
		'Cost per 1,000 impressions',
		'$',
		[
			['Spend ($)', 50],
			['Impressions', 10000]
		],
		'Spend divided by impressions, multiplied by 1,000.',
		([s, i]) => (s * 1000) / i
	),
	calc(
		'cpc',
		'Cost per click',
		'$',
		[
			['Spend ($)', 50],
			['Clicks', 100]
		],
		'Total spend divided by paid clicks.',
		([s, c]) => s / c
	),
	calc(
		'ad-budget',
		'Advertising budget',
		'$',
		[
			['Target conversions', 30],
			['Conversion rate (%)', 2],
			['Cost per click ($)', 0.5]
		],
		'Target conversions divided by the conversion rate, multiplied by the cost per click.',
		([n, r, c]) => (n * 100 * c) / r
	),
	calc(
		'mrr',
		'Monthly recurring revenue',
		'$ / month',
		[
			['Active subscribers', 100],
			['Monthly price ($)', 20]
		],
		'Active subscribers × monthly price. Exclude one-time fees.',
		([a, p]) => a * p
	),
	calc(
		'arr',
		'Annual recurring revenue',
		'$ / year',
		[['Monthly recurring revenue ($)', 2000]],
		'Monthly recurring revenue × 12 at a constant run rate.',
		([m]) => m * 12
	),
	calc(
		'churn',
		'Customer churn',
		'%',
		[
			['Starting customers', 100],
			['Customers lost', 5]
		],
		'Customers lost from the starting group divided by its original size.',
		([a, l]) => (l > a ? NaN : (l * 100) / a)
	),
	calc(
		'ltv',
		'Customer lifetime value',
		'$',
		[
			['Monthly revenue per customer ($)', 25],
			['Gross margin (%)', 80],
			['Monthly churn (%)', 5]
		],
		'Monthly revenue per customer × gross margin divided by constant monthly churn.',
		([r, m, c]) => (r * m) / c
	),
	calc(
		'compute',
		'Cloud compute cost',
		'$',
		[
			['Instances', 2],
			['Hours per instance', 100],
			['Hourly rate ($)', 0.06]
		],
		'Instances × hours × hourly rate. Storage and transfer are separate.',
		([n, h, r]) => n * h * r
	),
	calc(
		'storage',
		'Storage cost',
		'$ / month',
		[
			['Average stored GB', 100],
			['Rate per GB-month ($)', 0.02]
		],
		'Average stored GB × monthly unit rate. Excludes request charges.',
		([g, r]) => g * r
	),
	calc(
		'bandwidth',
		'Bandwidth cost',
		'$',
		[
			['Outbound GB', 110],
			['Free GB', 10],
			['Rate per billable GB ($)', 0.09]
		],
		'Outbound data beyond the allowance × unit rate.',
		([g, f, r]) => Math.max(0, g - f) * r
	),
	calc(
		'hourly',
		'Freelance hourly rate',
		'$ / hour',
		[
			['Target income ($)', 4500],
			['Expenses ($)', 500],
			['Billable hours', 100]
		],
		'Income goal plus expenses divided by billable hours in the same period.',
		([i, e, h]) => (i + e) / h
	),
	calc(
		'quote',
		'Project estimate',
		'$',
		[
			['Hours', 20],
			['Hourly rate ($)', 50],
			['Materials ($)', 200]
		],
		'Estimated hours × rate plus materials, before tax.',
		([h, r, m]) => h * r + m
	),
	calc(
		'video-revenue',
		'Video ad revenue',
		'$',
		[
			['Views', 100000],
			['Revenue per 1,000 views ($)', 5]
		],
		'Views × creator RPM divided by 1,000. Use your own historical RPM.',
		([v, r]) => (v * r) / 1000
	),
	calc(
		'video-size',
		'Video file size',
		'MB',
		[
			['Duration (minutes)', 10],
			['Total bitrate (Mbps)', 8]
		],
		'Seconds × combined audio and video bitrate divided by eight. Decimal MB, excluding container overhead.',
		([m, b]) => (m * 60 * b) / 8
	),
	calc(
		'work-hours',
		'Working hours',
		'hours',
		[
			['Elapsed hours', 8],
			['Break (minutes)', 30]
		],
		'Elapsed hours minus unpaid break time converted to hours.',
		([h, m]) => (m > h * 60 ? NaN : h - m / 60)
	),
	calc(
		'app-revenue',
		'Mobile app ad revenue',
		'$ / day',
		[
			['Daily users', 10000],
			['Requests per user', 3],
			['Fill rate (%)', 90],
			['Primary market eCPM ($)', 5],
			['Primary traffic (%)', 70],
			['Other markets eCPM ($)', 5]
		],
		'Daily users × requests × fill rate × traffic-weighted eCPM ÷ 1,000. Assumes each filled request is viewed.',
		([u, r, f, a, p, b]) => (u * r * f * (a * p + b * (100 - p))) / 10000000
	)
];
export type Calculator = (typeof calculators)[number];
export function calculate(c: Calculator, values: number[]) {
	if (
		values.length !== c.fields.length ||
		values.some((v, i) => !Number.isFinite(v) || v < 0 || (c.fields[i][0].includes('%') && v > 100))
	)
		throw Error();
	const result = c.compute(values);
	if (!Number.isFinite(result)) throw Error();
	return result;
}
export function weekdays(a: string, b: string) {
	const first = new Date(Math.min(Date.parse(a), Date.parse(b)));
	const days = Math.abs(Date.parse(a) - Date.parse(b)) / 86400000;
	let count = Math.floor(days / 7) * 5;
	for (let i = 0; i < days % 7; i++) {
		const n = (first.getUTCDay() + i) % 7;
		if (n !== 0 && n !== 6) count++;
	}
	return count;
}
