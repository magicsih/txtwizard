export function validateBatch(files: { size: number }[]) {
	if (
		!files.length ||
		files.length > 20 ||
		files.reduce((n, f) => n + f.size, 0) > 50 * 1024 * 1024
	)
		throw Error('Choose up to 20 files totalling 50 MiB.');
}
export function dimensions(w: number, h: number, max: number) {
	if (!(w > 0 && h > 0 && w * h <= 24000000 && max > 0 && Number.isInteger(max)))
		throw Error('Use at most 24 megapixels and a positive whole number of pixels.');
	const ratio = Math.min(1, max / Math.max(w, h));
	return [w, h].map((n) => Math.max(1, Math.round(n * ratio)));
}
export async function fit(bytes: number, encode: (q: number) => Promise<Blob>) {
	let low = 0,
		high = 1,
		best: Blob | undefined;
	for (let i = 0; i < 9; i++) {
		const quality = i === 0 ? 0 : (low + high) / 2;
		const file = await encode(quality);
		if (file.size <= bytes) {
			low = quality;
			best = file;
		} else high = quality;
	}
	if (!best) throw Error('Target too small. Resize the image first or increase the target.');
	return best;
}
