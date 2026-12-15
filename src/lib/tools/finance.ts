export function schedule(
	id: string,
	principal: number,
	rate: number,
	months: number,
	extra: number
) {
	if (
		![principal, rate, months, extra].every((n) => Number.isFinite(n) && n >= 0 && n <= 1e12) ||
		rate > 100 ||
		!Number.isInteger(months) ||
		months < 1 ||
		months > 600
	)
		throw Error();
	const monthly = rate / 1200;
	const exponent = months * Math.log1p(monthly);
	const loan = id === 'loan';
	const payment = monthly ? (principal * monthly) / -Math.expm1(-exponent) : principal / months;
	const annuity = monthly ? Math.expm1(exponent) / monthly : months;
	const contribution =
		id === 'goal' ? Math.max(0, (extra - principal * Math.exp(exponent)) / annuity) : extra;
	let balance = principal,
		total = 0;
	const rows = Array.from({ length: months }, (_, i) => {
		const interest = balance * monthly;
		const flow = loan ? payment : contribution;
		// Use the present value of remaining payments to avoid compounding roundoff.
		const remaining = months - i - 1;
		balance = loan
			? payment * (monthly ? -Math.expm1(-remaining * Math.log1p(monthly)) / monthly : remaining)
			: balance + interest + flow;
		total += interest;
		if (balance > Number.MAX_SAFE_INTEGER / 100) throw Error();
		return { month: i + 1, interest, flow, balance };
	});
	return { value: loan ? payment : id === 'goal' ? contribution : balance, rows, total };
}
