import { section, check } from './numeric';

const ads = section('marketing', 'Acquisition');
const funnel = section('marketing', 'Funnels');
const audience = section('marketing', 'Audience');

function percent(part: number, total: number) {
	check(part <= total, 'The subset cannot exceed its total.');
	return (part * 100) / total;
}

export const marketing = [
	ads(
		'click-through-rate',
		'Click-through rate',
		'Measure how often ad impressions lead to clicks.',
		'Divide clicks by impressions from the same placement and date range. This counts clicks, so repeated clicks on an impression are included if your report counts them.',
		[
			['Impressions', 24000, 'total'],
			['Clicks', 720, 'count']
		],
		'3.00%',
		([impressions, clicks]) => [['CTR', (100 * clicks) / impressions, '%']]
	),
	funnel(
		'conversion-rate',
		'Session conversion rate',
		'Find the share of visits where a goal was completed.',
		'Divide sessions with at least one conversion by all sessions. Count each session once, even if a visitor completes the goal several times.',
		[
			['Sessions', 3200, 'total'],
			['Converted sessions', 144, 'count']
		],
		'4.50%',
		([sessions, converted]) => [
			['Conversion rate', percent(converted, sessions), '%'],
			['Sessions without conversion', sessions - converted, 'visits', 0]
		]
	),
	ads(
		'customer-acquisition',
		'Customer acquisition cost',
		'Combine sales and marketing expenses to estimate the cost of each new customer.',
		'Add acquisition spending from both teams and divide by new paying customers. Align costs and acquisitions with the same cohort. Do not include renewals.',
		[
			['Sales cost (USD)', 2400],
			['Marketing cost (USD)', 3600],
			['New customers', 80, 'total']
		],
		'75.00 USD',
		([sales, marketing, customers]) => [
			['Cost per customer', (sales + marketing) / customers, 'USD'],
			['Total acquisition cost', sales + marketing, 'USD']
		]
	),
	funnel(
		'average-order',
		'Average order value',
		'Compare order revenue before and after refunds.',
		'Subtract refunds from order revenue and divide by the original order count. Keep refunded orders in the count and use refunds from those same orders.',
		[
			['Order revenue (USD)', 12500],
			['Refunds (USD)', 500],
			['Orders', 150, 'total']
		],
		'80.00 USD',
		([gross, refunds, orders]) => {
			check(refunds <= gross, 'Refunds exceed the original order revenue.');
			return [
				['Net average order value', (gross - refunds) / orders, 'USD'],
				['Before refunds', gross / orders, 'USD']
			];
		}
	),
	funnel(
		'cart-abandonment',
		'Cart abandonment',
		'Count carts that did not reach checkout completion.',
		'Subtract completed carts from created carts and divide the difference by created carts. Use a consistent observation window and count each cart once.',
		[
			['Carts created', 800, 'total'],
			['Carts converted to orders', 240, 'count']
		],
		'70.00%',
		([carts, orders]) => [
			['Abandonment', 100 - percent(orders, carts), '%'],
			['Completed carts', percent(orders, carts), '%']
		]
	),
	ads(
		'ad-frequency',
		'Average ad frequency',
		'Estimate how many times a reached person saw the campaign.',
		'Divide impressions by unique people reached across the entire period. Deduplicate reach across placements first. The average hides differences in individual exposure.',
		[
			['Impressions', 85000, 'total'],
			['Unique people reached', 20000, 'total']
		],
		'4.25×',
		([views, people]) => {
			check(people <= views, 'Unique reach cannot exceed impressions.');
			return [['Average exposures per person', views / people, '×']];
		}
	),
	audience(
		'engagement-rate',
		'Engagement rate by reach',
		'Compare reactions, comments and shares with the audience reached.',
		'Add all interactions, divide by unique reach and multiply by 100. One person can interact several times, so the rate may exceed 100%.',
		[
			['Unique reach', 4000, 'total'],
			['Reactions', 120, 'count'],
			['Comments', 30, 'count'],
			['Shares', 10, 'count']
		],
		'4.00%',
		([reach, likes, comments, shares]) => [
			['Engagement rate', (100 * (likes + comments + shares)) / reach, '%']
		]
	),
	audience(
		'email-funnel',
		'Email delivery and click funnel',
		'Track a campaign from attempted delivery through opens and clicks.',
		'Subtract bounces from sends. Calculate unique opens per delivery and clicks per opener. Count unique recipients, including clickers as openers. Privacy filters and automated opens can affect the result.',
		[
			['Emails sent', 10000, 'total'],
			['Bounces', 200, 'count'],
			['Unique openers', 2450, 'total'],
			['Openers who clicked', 245, 'count']
		],
		'Open rate: 25.00%',
		([sent, bounced, opened, clicked]) => {
			const delivered = sent - bounced;
			check(delivered > 0, 'At least one email must be delivered.');
			return [
				['Delivery rate', percent(delivered, sent), '%'],
				['Open rate', percent(opened, delivered), '%'],
				['Click-to-open rate', percent(clicked, opened), '%'],
				['Click rate per delivery', percent(clicked, delivered), '%']
			];
		}
	),
	funnel(
		'lead-forecast',
		'Sales funnel forecast',
		'Model leads, qualified prospects and new sales from a traffic estimate.',
		'Multiply visits by each successive stage rate. Each percentage uses the previous stage as its base. Multiply expected customers by revenue per new customer. Fractional counts are averages.',
		[
			['Visits', 10000, 'total'],
			['Visitor to lead (%)', 6, 'percentage'],
			['Lead qualification (%)', 40, 'percentage'],
			['Qualified to sale (%)', 25, 'percentage'],
			['Revenue per customer (USD)', 120]
		],
		'7,200.00 USD',
		([visits, rate, qualified, close, value]) => {
			const leads = (visits * rate) / 100;
			const prospects = (leads * qualified) / 100;
			const customers = (prospects * close) / 100;
			return [
				['Leads', leads, 'leads'],
				['Qualified leads', prospects, 'leads'],
				['New customers', customers, 'customers'],
				['Expected revenue', customers * value, 'USD']
			];
		}
	),
	audience(
		'viral-coefficient',
		'Referral coefficient',
		'Estimate how many new users each member brings in one invitation cycle.',
		'Divide invitations by the original user count and multiply by the invite acceptance rate. Include members who sent no invites and count only acceptances that become distinct new users.',
		[
			['Original users', 400, 'total'],
			['Invitations', 1200, 'count'],
			['Acceptance rate (%)', 15, 'percentage']
		],
		'0.45×',
		([users, invites, rate]) => [
			['New users per original user', ((invites / users) * rate) / 100, '×']
		]
	),
	audience(
		'nps-score',
		'Net Promoter Score',
		'Summarize a 0 to 10 recommendation survey using three response groups.',
		'Subtract the share of detractors from the share of promoters, expressed in percentage points. Passives count toward the response total. The score ranges from −100 to 100.',
		[
			['Promoters (9–10)', 140, 'count'],
			['Passives (7–8)', 40, 'count'],
			['Detractors (0–6)', 20, 'count']
		],
		'60.00 points',
		([promoters, passives, detractors]) => {
			const total = promoters + passives + detractors;
			check(total > 0, 'Enter at least one response.');
			return [
				['NPS', (100 * (promoters - detractors)) / total, 'points'],
				['Promoter share', percent(promoters, total), '%'],
				['Detractor share', percent(detractors, total), '%']
			];
		}
	),
	funnel(
		'conversion-lift',
		'A/B conversion lift',
		'Compare the conversion rates of a control and a variant.',
		'Subtract the control rate from the variant rate for the percentage-point difference. Divide that difference by the control rate for relative lift. This describes the sample only and does not test significance.',
		[
			['Control visitors', 2000, 'total'],
			['Control conversions', 80, 'total'],
			['Variant visitors', 1800, 'total'],
			['Variant conversions', 90, 'count']
		],
		'Relative lift: 25.00%',
		([n1, c1, n2, c2]) => {
			const a = percent(c1, n1),
				b = percent(c2, n2);
			return [
				['Relative lift', (100 * (b - a)) / a, '%'],
				['Difference', b - a, 'points'],
				['Control', a, '%'],
				['Variant', b, '%']
			];
		}
	),
	ads(
		'campaign-pacing',
		'Campaign budget pacing',
		'Adjust daily spend for the days remaining in a campaign.',
		'Divide the unspent budget by remaining days. Compare spending to date with a uniform schedule. Enter whole days already completed and exclude partial days.',
		[
			['Total budget (USD)', 3000, 'positive'],
			['Spend to date (USD)', 1300],
			['Campaign length (days)', 30, 'total'],
			['Completed days', 10, 'count']
		],
		'85.00 USD',
		([budget, spent, days, elapsed]) => {
			check(elapsed < days, 'At least one full day must remain.');
			check(spent <= budget, 'This campaign has already exceeded its budget.');
			return [
				['Remaining budget per day', (budget - spent) / (days - elapsed), 'USD'],
				['Spend above or below plan', spent - (budget * elapsed) / days, 'USD']
			];
		}
	),
	ads(
		'search-opportunity',
		'Organic search click opportunity',
		'Estimate how a change in search click-through rate affects traffic.',
		'Apply your target click-through rate to historical search impressions and subtract observed clicks. Keep query, device and time period consistent. Impressions are assumed to remain unchanged.',
		[
			['Search impressions', 50000, 'total'],
			['Current clicks', 1000, 'count'],
			['Target CTR (%)', 3.5, 'percentage']
		],
		'750 clicks',
		([views, clicks, target]) => [
			['Estimated change', (views * target) / 100 - clicks, 'clicks', 0],
			['Current CTR', percent(clicks, views), '%']
		]
	),
	ads(
		'affiliate-commission',
		'Affiliate commission',
		'Calculate a partner payout after refunds.',
		'Subtract refunds from tracked sales and apply a flat commission percentage to the eligible balance. This assumes all remaining sales qualify under the same agreement.',
		[
			['Tracked sales (USD)', 3200],
			['Refunded sales (USD)', 200],
			['Commission (%)', 12, 'percentage']
		],
		'360.00 USD',
		([gross, refunds, rate]) => {
			check(refunds <= gross, 'Refunded sales cannot exceed tracked sales.');
			const payout = ((gross - refunds) * rate) / 100;
			return [
				['Partner payout', payout, 'USD'],
				['Retained sales after payout', gross - refunds - payout, 'USD']
			];
		}
	)
];
