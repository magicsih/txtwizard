import { section, check } from './numeric';

const cash = section('business', 'Cash flow');
const operations = section('business', 'Operations');

export const business = [
	cash(
		'cash-runway',
		'Cash runway',
		'Estimate how long cash reserves can cover an operating shortfall.',
		'Subtract cash receipts from spending to find monthly net burn, then divide available cash by burn. Keep receipts and spending constant. A surplus has no finite runway.',
		[
			['Cash available (USD)', 50000],
			['Monthly receipts (USD)', 15000],
			['Monthly spending (USD)', 20000]
		],
		'10.00 months',
		([balance, inflow, outflow]) => {
			const burn = outflow - inflow;
			check(burn > 0, 'Spending must exceed receipts for cash to run out.');
			return [
				['Net burn per month', burn, 'USD'],
				['Cash runway', balance / burn, 'months']
			];
		}
	),
	cash(
		'working-capital',
		'Working capital',
		'Compare short-term assets with liabilities due in the same operating cycle.',
		'Subtract current liabilities from current assets. The current ratio divides the same assets by those liabilities. Some assets may take time to convert into cash.',
		[
			['Current assets (USD)', 75000],
			['Current liabilities (USD)', 30000, 'positive']
		],
		'45,000.00 USD',
		([assets, debt]) => [
			['Working capital', assets - debt, 'USD'],
			['Current ratio', assets / debt, '×']
		]
	),
	cash(
		'cash-cycle',
		'Cash conversion cycle',
		'Estimate the time between paying suppliers and collecting from customers.',
		'Add average inventory days to collection days, then subtract supplier payment days. A negative cycle means collections precede payment on average.',
		[
			['Days inventory outstanding', 36],
			['Days sales outstanding', 24],
			['Days payables outstanding', 30]
		],
		'30.00 days',
		([inventory, sales, payables]) => [
			['Cash conversion cycle', inventory + sales - payables, 'days'],
			['Operating cycle', inventory + sales, 'days']
		]
	),
	operations(
		'reorder-point',
		'Inventory reorder point',
		'Find the stock level that triggers a replenishment order.',
		'Multiply average daily demand by supplier lead time in days. Add safety stock and round up to a whole unit. Use the same calendar for both inputs.',
		[
			['Units sold per day', 12.5],
			['Lead time (days)', 7],
			['Safety stock (units)', 20, 'count']
		],
		'108 units',
		([daily, lead, reserve]) => [
			['Reorder point', Math.ceil(daily * lead + reserve), 'units', 0],
			['Expected demand during lead time', daily * lead, 'units']
		]
	),
	operations(
		'order-quantity',
		'Economic order quantity',
		'Balance the cost of ordering inventory against the cost of holding it.',
		'Take the square root of twice annual demand times cost per order divided by annual holding cost per unit. Compare both adjacent whole quantities under constant demand, instant replenishment and no volume discounts.',
		[
			['Annual demand (units)', 12000, 'total'],
			['Cost per order (USD)', 30, 'positive'],
			['Annual holding cost per unit (USD)', 8, 'positive']
		],
		'300 units',
		([demand, cost, holding]) => {
			const annual = (n: number) => (demand / n) * cost + (n * holding) / 2;
			const lower = Math.max(1, Math.floor(Math.sqrt((2 * demand * cost) / holding)));
			const quantity = annual(lower) <= annual(lower + 1) ? lower : lower + 1;
			return [
				['Order quantity', quantity, 'units', 0],
				['Annual ordering and holding cost', annual(quantity), 'USD']
			];
		}
	),
	operations(
		'capacity-use',
		'Capacity utilization',
		'Check how much of a production line’s capacity is in use.',
		'Divide actual output by maximum feasible output for the same period. Count only finished units of the same kind.',
		[
			['Output (units)', 1720, 'count'],
			['Maximum capacity (units)', 2000, 'total']
		],
		'86.00%',
		([actual, capacity]) => {
			check(actual <= capacity, 'Output cannot exceed maximum capacity.');
			return [
				['Utilization', (100 * actual) / capacity, '%'],
				['Unused capacity', capacity - actual, 'units', 0]
			];
		}
	),
	operations(
		'depreciation',
		'Straight-line depreciation',
		'Spread an asset’s depreciable cost evenly over its useful life.',
		'Subtract residual value from cost and divide by the useful life in full years. The monthly estimate divides that amount by twelve. Excludes tax rules and partial-year conventions.',
		[
			['Asset cost (USD)', 24000, 'positive'],
			['Residual value (USD)', 4000],
			['Useful life (years)', 5, 'years']
		],
		'4,000.00 USD',
		([cost, residual, years]) => {
			check(residual <= cost, 'Residual value cannot exceed cost.');
			const annual = (cost - residual) / years;
			return [
				['Annual depreciation', annual, 'USD'],
				['Monthly depreciation', annual / 12, 'USD']
			];
		}
	),
	operations(
		'labor-cost',
		'Team labor cost',
		'Budget wages and employer overhead for a group working the same schedule.',
		'Multiply team size by hours per person and hourly pay. Apply the overhead percentage to wages. Enter a blended rate if shifts vary. No statutory contribution or overtime rules are assumed.',
		[
			['Team size', 6, 'total'],
			['Hours per person', 35],
			['Hourly pay (USD)', 25],
			['Employer overhead (%)', 20]
		],
		'Total labor cost: 6,300.00 USD',
		([workers, hours, pay, overhead]) => {
			const wages = workers * hours * pay;
			return [
				['Total labor cost', wages * (1 + overhead / 100), 'USD'],
				['Base wages', wages, 'USD'],
				['Overhead', (wages * overhead) / 100, 'USD']
			];
		}
	),
	cash(
		'invoice-balance',
		'Invoice balance',
		'Reconcile a discounted invoice with charges and a payment already received.',
		'Apply the discount to the goods subtotal only, add charges, then subtract payments. Negative balances indicate a credit. Include any applicable taxes in the amounts you enter.',
		[
			['Goods subtotal (USD)', 1200],
			['Discount (%)', 10, 'percentage'],
			['Other charges (USD)', 45],
			['Already paid (USD)', 500]
		],
		'625.00 USD',
		([subtotal, discount, fees, paid]) => {
			const total = subtotal * (1 - discount / 100) + fees;
			return [
				['Balance due', total - paid, 'USD'],
				['Invoice total', total, 'USD']
			];
		}
	),
	cash(
		'payback-period',
		'Project payback period',
		'Estimate when monthly project savings recover a setup cost.',
		'Divide the upfront cost by monthly savings after recurring costs. Savings accrue evenly during each month. This simple payback calculation ignores discounting and benefits after payback.',
		[
			['Setup cost (USD)', 4800, 'positive'],
			['Monthly savings (USD)', 650],
			['Monthly running costs (USD)', 250]
		],
		'12.00 months',
		([cost, savings, expenses]) => {
			check(savings > expenses, 'Savings must exceed running costs.');
			return [
				['Payback period', cost / (savings - expenses), 'months'],
				['Monthly net savings', savings - expenses, 'USD']
			];
		}
	)
];
