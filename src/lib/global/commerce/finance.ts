import { section, check } from './numeric';

const loans = section('finance', 'Borrowing');
const savings = section('finance', 'Saving');
const portfolio = section('finance', 'Investing');
const household = section('finance', 'Household');

// Present value of a unit paid at the end of each period.
function annuity(rate: number, periods: number) {
	return rate === 0 ? periods : -Math.expm1(-periods * Math.log1p(rate)) / rate;
}

function periods(n: number) {
	// Avoid charging another month for floating-point noise at a whole period.
	const nearest = Math.round(n);
	const count = Math.max(
		1,
		Math.abs(n - nearest) <= Number.EPSILON * 8 * n ? nearest : Math.ceil(n)
	);
	check(count <= 1200, 'The estimate exceeds 1,200 months. Try a larger payment.');
	return count;
}

function payoff(balance: number, rate: number, payment: number) {
	check(payment > balance * rate, 'Monthly payment must exceed the first month’s interest.');
	const exact =
		rate === 0 ? balance / payment : -Math.log1p((-balance * rate) / payment) / Math.log1p(rate);
	const months = periods(exact);
	// Value the remaining fraction at the last full payment, then accrue the final month.
	const last =
		months === 1 ? balance * (1 + rate) : payment * annuity(rate, exact - months + 1) * (1 + rate);
	const interest = rate === 0 ? 0 : Math.max(0, payment * (months - 1) + last - balance);
	return { months, last, interest };
}

export const finance = [
	loans(
		'extra-payments',
		'Extra loan payments',
		'See how adding a fixed amount to each monthly payment changes the payoff date and interest.',
		'The regular payment amortizes the balance over the remaining term. Each month, interest accrues at the nominal annual rate divided by twelve. Extra payments reduce principal immediately after interest. No fees, prepayment penalties or intermediate cent rounding.',
		[
			['Outstanding principal (USD)', 20000, 'positive'],
			['Annual rate (%)', 6, 'percentage'],
			['Months remaining', 60, 'months'],
			['Extra each month (USD)', 100]
		],
		'47 months',
		([principal, annual, term, extra]) => {
			const r = annual / 1200;
			const payment = principal / annuity(r, term);
			const plan =
				extra === 0
					? { months: term, last: payment, interest: payment * term - principal }
					: payoff(principal, r, payment + extra);
			return [
				['Regular payment', payment, 'USD'],
				['New payoff time', plan.months, 'months', 0],
				['Time saved', term - plan.months, 'months', 0],
				['Interest saved', Math.max(0, payment * term - principal - plan.interest), 'USD'],
				['Last payment', plan.last, 'USD']
			];
		}
	),
	savings(
		'savings-time',
		'Time to a savings goal',
		'Find the first month your balance can reach a target.',
		'Interest accrues monthly at one twelfth of the annual rate before each deposit. The estimate assumes a constant rate, no withdrawals, no fees and a maximum of 1,200 months. Deposits stop when the goal is reached.',
		[
			['Starting savings (USD)', 1000],
			['Goal (USD)', 5000, 'positive'],
			['Month-end deposit (USD)', 250],
			['Annual rate (%)', 6, 'percentage']
		],
		'16 months',
		([current, target, deposit, annual]) => {
			const r = annual / 1200;
			const gap = Math.max(0, target - current);
			const growth = deposit + current * r;
			check(
				!gap || growth > 0,
				'Add a deposit or interest-bearing starting balance to reach this goal.'
			);
			const months = !gap
				? 0
				: periods(r ? Math.log1p((gap * r) / growth) / Math.log1p(r) : gap / deposit);
			return [
				['Time to goal', months, 'months', 0],
				['Deposits over this period', deposit * months, 'USD'],
				['Starting gap', gap, 'USD']
			];
		}
	),
	savings(
		'simple-interest',
		'Simple interest',
		'Calculate interest earned only on the starting principal.',
		'Multiply principal by the annual interest rate and the number of months divided by twelve. Interest is never reinvested. The estimate excludes fees and taxes.',
		[
			['Principal (USD)', 5000, 'positive'],
			['Annual rate (%)', 4, 'percentage'],
			['Term (months)', 18, 'months']
		],
		'300.00 USD',
		([principal, rate, months]) => {
			const interest = (principal * rate * months) / 1200;
			return [
				['Interest', interest, 'USD'],
				['Total at maturity', principal + interest, 'USD']
			];
		}
	),
	savings(
		'effective-yield',
		'Effective annual yield',
		'Compare quoted nominal rates with different compounding frequencies.',
		'Divide the nominal annual rate by the number of equal periods, add one, raise to the number of periods and subtract one. All interest is reinvested for a year, without fees or tax.',
		[
			['Nominal annual rate (%)', 6, 'percentage'],
			['Compounding periods per year', 12, 'total']
		],
		'6.17%',
		([annual, n]) => {
			check(n <= 366, 'Choose up to 366 compounding periods per year.');
			return [
				['Effective annual yield', 100 * Math.expm1(n * Math.log1p(annual / (100 * n))), '%']
			];
		}
	),
	portfolio(
		'real-return',
		'Inflation-adjusted return',
		'Measure the change in purchasing power after one year.',
		'Divide one plus your nominal return by one plus inflation and subtract one. Use rates covering the same year. Include fees and taxes in the nominal return if needed.',
		[
			['Annual nominal return (%)', 8, 'change'],
			['Annual inflation (%)', 3, 'change']
		],
		'4.85%',
		([gain, inflation]) => [
			['Inflation-adjusted return', (100 * (gain - inflation)) / (100 + inflation), '%']
		]
	),
	household(
		'purchasing-power',
		'Purchasing power',
		'Estimate what a future cash amount would buy at today’s prices.',
		'Divide future cash by one plus the assumed annual inflation rate raised to the number of years. This assumes uniform price changes and no interest earned on the cash.',
		[
			['Future amount (USD)', 10000],
			['Annual inflation (%)', 3, 'change'],
			['Years ahead', 10, 'years']
		],
		'7,440.94 USD',
		([future, inflation, years]) => [
			['Today’s equivalent', future / (1 + inflation / 100) ** years, 'USD']
		]
	),
	portfolio(
		'cagr',
		'Compound annual growth rate',
		'Convert start and end values into a single annualized growth rate.',
		'Divide ending value by starting value, take the root for the number of years and subtract one. This assumes no external cash flows. Enter an ending value that includes reinvested distributions.',
		[
			['Starting value (USD)', 10000, 'positive'],
			['Ending value (USD)', 14400],
			['Years elapsed', 2, 'years']
		],
		'CAGR: 20.00%',
		([start, end, years]) => [
			['CAGR', 100 * ((end / start) ** (1 / years) - 1), '%'],
			['Total gain', end - start, 'USD']
		]
	),
	portfolio(
		'present-value',
		'Present value of a lump sum',
		'Discount a scheduled payment to its equivalent value today.',
		'Divide a single future payment by one plus the effective annual discount rate raised to the number of years. Assumes a known end date and no earlier payments.',
		[
			['Future payment (USD)', 12100],
			['Annual discount rate (%)', 10, 'percentage'],
			['Years until payment', 2, 'years']
		],
		'10,000.00 USD',
		([future, rate, years]) => [['Present value', future / (1 + rate / 100) ** years, 'USD']]
	),
	portfolio(
		'project-npv',
		'Project net present value',
		'Compare a project’s upfront cost with the discounted value of recurring net receipts.',
		'Discount each equal year-end net receipt at the same annual rate, sum them and subtract the upfront cost. Excludes any resale value. Use net amounts after operating expenses.',
		[
			['Initial cost (USD)', 10000],
			['Annual net receipt (USD)', 3000],
			['Annual discount rate (%)', 10, 'percentage'],
			['Project years', 5, 'years']
		],
		'1,372.36 USD',
		([cost, receipt, rate, years]) => {
			const total = receipt * annuity(rate / 100, years);
			return [
				['Net present value', total - cost, 'USD'],
				['Discounted receipts', total, 'USD']
			];
		}
	),
	loans(
		'debt-to-income',
		'Debt-to-income ratio',
		'Measure how much gross monthly income goes toward debt payments.',
		'Divide total monthly debt obligations by gross monthly income before deductions. Include all required debt payments for the same borrower or household. Lenders may use different definitions.',
		[
			['Monthly gross income (USD)', 6000, 'positive'],
			['Monthly debt payments (USD)', 1500]
		],
		'Debt-to-income ratio: 25.00%',
		([income, payments]) => [['Debt-to-income ratio', (100 * payments) / income, '%']]
	),
	loans(
		'loan-to-value',
		'Loan-to-value ratio',
		'Compare a secured loan balance with the estimated value of its collateral.',
		'Divide the outstanding balance by the current asset value. Equity equals asset value minus debt. Use balances and valuations from the same date. Selling costs are excluded.',
		[
			['Asset value (USD)', 300000, 'positive'],
			['Outstanding loan (USD)', 225000]
		],
		'75.00%',
		([value, loan]) => [
			['Loan-to-value ratio', (100 * loan) / value, '%'],
			['Equity', value - loan, 'USD']
		]
	),
	household(
		'net-worth',
		'Net worth',
		'Combine cash, investments and other assets, then account for outstanding debt.',
		'Add current asset values and subtract liabilities on the same date. Enter full property values and include associated loans once in debt. Ignore transaction costs and potential taxes.',
		[
			['Cash and deposits (USD)', 20000],
			['Investments (USD)', 35000],
			['Other assets (USD)', 150000],
			['Debt (USD)', 110000]
		],
		'95,000.00 USD',
		([cash, investments, assets, debt]) => [
			['Net worth', cash + investments + assets - debt, 'USD'],
			['Total assets', cash + investments + assets, 'USD']
		]
	),
	household(
		'emergency-fund',
		'Emergency fund coverage',
		'Compare an accessible cash reserve with a chosen number of months of essential expenses.',
		'Divide reserves by monthly essentials to estimate coverage. Multiply the same expenses by the target months to find the required reserve. Assumes no income or interest during the period.',
		[
			['Essential monthly costs (USD)', 1800, 'positive'],
			['Target coverage (months)', 6, 'months'],
			['Cash reserve (USD)', 4500]
		],
		'Shortfall: 6,300.00 USD',
		([expenses, months, cash]) => [
			['Current coverage', cash / expenses, 'months'],
			['Target reserve', expenses * months, 'USD'],
			['Shortfall', Math.max(0, expenses * months - cash), 'USD']
		]
	),
	household(
		'savings-rate',
		'Monthly savings rate',
		'Measure the share of take-home income left after spending.',
		'Subtract monthly spending from income after deductions, then divide by that income. Exclude transfers between your own accounts from spending. A negative rate indicates a monthly shortfall.',
		[
			['Take-home income (USD)', 4500, 'positive'],
			['Monthly spending (USD)', 3600]
		],
		'Savings rate: 20.00%',
		([income, spent]) => [
			['Savings rate', (100 * (income - spent)) / income, '%'],
			['Monthly balance', income - spent, 'USD']
		]
	),
	loans(
		'card-payoff',
		'Credit card payoff',
		'Estimate how long a fixed monthly payment takes to clear a card balance.',
		'Apply annual interest divided by twelve to the unpaid balance, then subtract the payment. The last payment may be smaller. Assumes no new purchases or fees. Actual cards may use daily interest and minimum payments.',
		[
			['Card balance (USD)', 2000, 'positive'],
			['Annual rate (%)', 18, 'percentage'],
			['Fixed monthly payment (USD)', 100, 'positive']
		],
		'24 months',
		([balance, annual, payment]) => {
			const plan = payoff(balance, annual / 1200, payment);
			return [
				['Payoff time', plan.months, 'months', 0],
				['Interest paid', plan.interest, 'USD'],
				['Last payment', plan.last, 'USD']
			];
		}
	),
	loans(
		'refinance-cost',
		'Refinancing cost comparison',
		'Compare remaining payments on a loan with a replacement loan and its upfront fees.',
		'Both fixed rates are nominal annual rates divided by twelve. Compare all monthly payments over the respective full terms, with fees paid separately. Positive savings mean lower total cash paid. No discounting or early payoff.',
		[
			['Outstanding balance (USD)', 120000, 'positive'],
			['Existing rate (%)', 6, 'percentage'],
			['Existing term (months)', 120, 'months'],
			['New rate (%)', 5, 'percentage'],
			['New term (months)', 120, 'months'],
			['Upfront fees (USD)', 1000]
		],
		'1,332.25 USD',
		([balance, oldRate, oldTerm, newRate, newTerm, fees]) => {
			const current = balance / annuity(oldRate / 1200, oldTerm);
			const replacement = balance / annuity(newRate / 1200, newTerm);
			return [
				['Existing monthly payment', current, 'USD'],
				['New monthly payment', replacement, 'USD'],
				['Total savings after fees', current * oldTerm - replacement * newTerm - fees, 'USD']
			];
		}
	),
	portfolio(
		'rental-yield',
		'Net rental yield',
		'Estimate a property’s annual rental income relative to its purchase cost.',
		'Multiply average rent collected per month by twelve and subtract annual operating costs. Divide by purchase cost. Include vacancies in average rent and exclude financing, taxes on income and resale gains.',
		[
			['Purchase cost (USD)', 200000, 'positive'],
			['Monthly rent collected (USD)', 1500],
			['Annual operating costs (USD)', 4000]
		],
		'7.00%',
		([cost, rent, expenses]) => [
			['Net rental yield', (100 * (12 * rent - expenses)) / cost, '%'],
			['Net operating income', 12 * rent - expenses, 'USD']
		]
	),
	portfolio(
		'dividend-yield',
		'Dividend yield',
		'Annualize a recurring dividend relative to the current price per share.',
		'Multiply the dividend per share by the number of equal payments expected in one year. Divide by the current share price. Dividends may change, and the estimate excludes special payments, taxes and price changes.',
		[
			['Price per share (USD)', 80, 'positive'],
			['Dividend per payment (USD)', 0.75],
			['Payments per year', 4, 'total']
		],
		'3.75%',
		([price, dividend, count]) => {
			check(count <= 366, 'Choose up to 366 payments per year.');
			return [
				['Indicated yield', (100 * dividend * count) / price, '%'],
				['Annual dividend per share', dividend * count, 'USD']
			];
		}
	),
	portfolio(
		'bond-price',
		'Annual coupon bond price',
		'Discount annual coupons and the principal repayment to estimate a bond price.',
		'Assumes one coupon per year, settlement on a coupon date and principal paid at maturity. Discount each coupon and face value at the same annual yield. Excludes accrued interest, fees, default and early redemption.',
		[
			['Face value (USD)', 1000, 'positive'],
			['Annual coupon rate (%)', 4, 'percentage'],
			['Annual yield (%)', 5, 'percentage'],
			['Years to maturity', 5, 'years']
		],
		'956.71 USD',
		([face, coupon, yieldRate, years]) => {
			const r = yieldRate / 100;
			const payment = (face * coupon) / 100;
			return [
				['Bond price', payment * annuity(r, years) + face / (1 + r) ** years, 'USD'],
				['Annual coupon', payment, 'USD']
			];
		}
	),
	portfolio(
		'average-cost',
		'Average share purchase price',
		'Combine two purchases at different prices and include transaction fees.',
		'Add the cost of both lots and any fees, then divide by all shares purchased. Use the same security and currency. Excludes sales, splits and tax accounting adjustments.',
		[
			['First lot (shares)', 100, 'positive'],
			['First unit price (USD)', 20],
			['Second lot (shares)', 50, 'positive'],
			['Second unit price (USD)', 26],
			['Combined fees (USD)', 3]
		],
		'22.02 USD',
		([q1, p1, q2, p2, fees]) => {
			const total = q1 * p1 + q2 * p2 + fees;
			return [
				['Average price per share', total / (q1 + q2), 'USD'],
				['Total purchase cost', total, 'USD']
			];
		}
	),
	portfolio(
		'portfolio-balance',
		'Portfolio allocation gap',
		'Compare an asset’s current weight with a target you choose.',
		'Multiply total portfolio value by the target weight and subtract the asset’s current value. A positive gap means the asset is below target. Assumes a fixed portfolio total and no transaction costs.',
		[
			['Portfolio total (USD)', 50000, 'positive'],
			['Asset value (USD)', 12500],
			['Target weight (%)', 30, 'percentage']
		],
		'2,500.00 USD',
		([total, asset, weight]) => {
			check(asset <= total, 'Asset value cannot exceed the total portfolio.');
			return [
				['Target minus actual', (total * weight) / 100 - asset, 'USD'],
				['Current weight', (100 * asset) / total, '%']
			];
		}
	),
	savings(
		'drawdown',
		'Rising monthly withdrawals',
		'Find a starting withdrawal that can rise each year while preserving a final cash reserve.',
		'Discount the desired reserve and all month-end withdrawals at the nominal annual rate divided by twelve. Divide available savings after reserving that amount by the present value of withdrawals starting at one unit. The first increase applies in month 13. Returns are constant and exclude taxes and fees.',
		[
			['Starting balance (USD)', 31200, 'positive'],
			['Annual rate (%)', 0, 'percentage'],
			['Months of withdrawals', 24, 'months'],
			['Annual withdrawal increase (%)', 10, 'percentage'],
			['Final reserve (USD)', 6000]
		],
		'1,100.00 USD',
		([balance, rate, months, increase, reserve]) => {
			const monthly = rate / 1200;
			const available = balance - reserve / (1 + monthly) ** months;
			check(available > 0, 'The reserve leaves no funds for withdrawals.');
			let factor = 1,
				present = 0,
				total = 0;
			for (let i = 1; i <= months; i++) {
				if (i > 1 && (i - 1) % 12 === 0) factor *= 1 + increase / 100;
				present += factor / (1 + monthly) ** i;
				total += factor;
			}
			const first = available / present;
			return [
				['First monthly withdrawal', first, 'USD'],
				['Last monthly withdrawal', first * factor, 'USD'],
				['Total withdrawals', first * total, 'USD']
			];
		}
	)
];
