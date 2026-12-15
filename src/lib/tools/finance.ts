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
		balance = loan && i === months - 1 ? 0 : balance + interest + (loan ? -flow : flow);
		total += interest;
		if (balance > Number.MAX_SAFE_INTEGER / 100) throw Error();
		return { month: i + 1, interest, flow, balance };
	});
	return { value: loan ? payment : id === 'goal' ? contribution : balance, rows, total };
}
