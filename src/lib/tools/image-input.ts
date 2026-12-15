import { dimensions } from './image';
export function rasterFile(value: string) {
	const encoded = value.trim().replace(/^data:image\/(png|jpeg|webp);base64,/i, '');
	if (encoded.length > 8 * 1024 * 1024) throw Error();
	const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
	const type =
		bytes[0] === 137
			? 'image/png'
			: bytes[0] === 255
				? 'image/jpeg'
				: bytes[0] === 82
					? 'image/webp'
					: '';
	if (!type) throw Error();
	return new File([bytes], 'decoded', { type });
}

export async function rasterize(file: File) {
	const text = await file.text();
	const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
	if (svg.localName !== 'svg' || /<!DOCTYPE|<\?xml-stylesheet/i.test(text)) throw Error();
	for (const el of [svg, ...svg.querySelectorAll('*')]) {
		if (
			!/^(svg|g|path|rect|ellipse|circle|polygon|polyline|line|title|desc|text|tspan|defs|linearGradient|radialGradient|stop)$/.test(
				el.localName
			)
		)
			throw Error();
		for (const attr of el.attributes) {
			if (/^(on|href|style|base)/i.test(attr.localName) || /url\s*\((?!#)|\\/i.test(attr.value))
				throw Error();
		}
	}
	const url = URL.createObjectURL(file);
	try {
		const image = new Image();
		image.src = url;
		await image.decode();
		dimensions(image.naturalWidth, image.naturalHeight, 24000000);
		return await createImageBitmap(image);
	} finally {
		URL.revokeObjectURL(url);
	}
}
