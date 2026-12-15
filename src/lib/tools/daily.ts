export function dayKey(date = new Date()) {
	return date.toISOString().slice(0, 10);
}
export function recent(key: string, today: string) {
	const days = (Date.parse(today) - Date.parse(key)) / 86400000;
	return days >= 0 && days < 30;
}
export function match(a: number, b: number, path: number[]) {
	const start = path[0],
		end = path.at(-1);
	return (start === a && end === b) || (end === a && start === b);
}
