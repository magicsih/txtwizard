function gcd(a: number, b: number): number {
	return b ? gcd(b, a % b) : a;
}
export function fractions(a: number, b: number) {
	const divisor = gcd(a, b);
	return b === divisor ? String(a / b) : a / divisor + '/' + b / divisor;
}
export function clockTime(minutes: number) {
	return (Math.floor(minutes / 60) % 12 || 12) + ':' + String(minutes % 60).padStart(2, '0');
}
export function worksheet(step: number, seed: number) {
	const count = 720 / step;
	// A stride coprime to 12, 24, 48 and 144 keeps the clocks distinct.
	const clocks = Array.from({ length: 12 }, (_, i) => ((seed * 7 + i * 11) % count) * step);
	const points = Array.from({ length: 8 }, (_, i) => {
		const index = (seed * 47 + i * 83) % 361;
		return {
			x: (index % 19) - 9,
			y: Math.floor(index / 19) - 9,
			label: String.fromCharCode(65 + i)
		};
	});
	return { clocks, points };
}
