export function position(time: number) {
	const day = Math.floor((time - Date.UTC(2026, 11, 16)) / 86400000);
	return day < 0 ? 'before' : day < 28 ? 'baseline' : day < 56 ? 'below-guide' : 'after';
}
