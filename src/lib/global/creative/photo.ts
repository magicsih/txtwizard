import { dimensions } from '$lib/tools/image';
import { type Output, textFile } from './result';

export function frame(w: number, h: number, ratio: number) {
	const width = Math.max(1, Math.round(Math.min(w, h * ratio)));
	const height = Math.max(1, Math.round(Math.min(h, w / ratio)));
	return [Math.floor((w - width) / 2), Math.floor((h - height) / 2), width, height] as const;
}
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const duotone = (brightness: number, a: number[], b: number[]) =>
	a.map((v, i) => Math.round(v + ((b[i] - v) * brightness) / 255));
export function tones(pixels: Uint8ClampedArray) {
	const bins = new Map<number, number[]>();
	for (let i = 0; i < pixels.length; i += 4) {
		if (pixels[i + 3] === 0) continue;
		const r = pixels[i],
			g = pixels[i + 1],
			b = pixels[i + 2];
		const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
		const bin = bins.get(key) ?? [0, 0, 0, 0];
		bin[0] += r;
		bin[1] += g;
		bin[2] += b;
		bin[3]++;
		bins.set(key, bin);
	}
	return [...bins.values()]
		.sort((a, b) => b[3] - a[3])
		.map(
			(bin) =>
				'#' +
				bin
					.slice(0, 3)
					.map((c) =>
						Math.round(c / bin[3])
							.toString(16)
							.padStart(2, '0')
					)
					.join('')
					.toUpperCase()
		);
}

function surface(w: number, h: number) {
	dimensions(w, h, 24000000);
	const ctx = new OffscreenCanvas(w, h).getContext('2d');
	if (!ctx) throw Error('The browser could not create a drawing surface.');
	return ctx;
}

function draw(id: string, source: ImageBitmap, args: string[]) {
	const w = source.width,
		h = source.height;
	const [arg, second] = args,
		n = Number(arg);
	if (id === 'photo-crop' || id === 'photo-avatar') {
		const [a, b] = (arg ?? '1:1').split(':').map(Number);
		const [x, y, width, height] = frame(w, h, a / b);
		const ctx = surface(width, height);
		if (id === 'photo-avatar') {
			ctx.arc(width / 2, height / 2, width / 2, 0, Math.PI * 2);
			ctx.clip();
		}
		ctx.drawImage(source, -x, -y);
		return ctx;
	}
	if (id === 'photo-frame') {
		const ctx = surface(w + 2 * n, h + 2 * n);
		ctx.fillStyle = second;
		ctx.fillRect(0, 0, w + 2 * n, h + 2 * n);
		ctx.clearRect(n, n, w, h);
		ctx.drawImage(source, n, n);
		return ctx;
	}
	if (id === 'photo-turn') {
		const angle = parseInt(arg);
		const ctx = angle === 180 ? surface(w, h) : surface(h, w);
		ctx.translate(ctx.canvas.width / 2, ctx.canvas.height / 2);
		ctx.rotate((angle * Math.PI) / 180);
		ctx.drawImage(source, -w / 2, -h / 2);
		return ctx;
	}
	if (id === 'photo-ascii' || id === 'photo-palette' || id === 'photo-blocks') {
		const [width, height] =
			id === 'photo-ascii'
				? [n, Math.max(1, Math.min(200, Math.round((h * n) / (w * 2))))]
				: id === 'photo-palette'
					? dimensions(w, h, 256)
					: [Math.ceil(w / n), Math.ceil(h / n)];
		const mini = surface(width, height);
		mini.drawImage(source, 0, 0, width, height);
		if (id !== 'photo-blocks') return mini;
		const ctx = surface(w, h);
		ctx.imageSmoothingEnabled = false;
		ctx.drawImage(mini.canvas, 0, 0, w, h);
		return ctx;
	}
	const ctx = surface(w, h);
	if (id === 'photo-reflect') {
		const horizontal = arg === 'Left to right';
		ctx.translate(horizontal ? w : 0, horizontal ? 0 : h);
		ctx.scale(horizontal ? -1 : 1, horizontal ? 1 : -1);
	}
	ctx.drawImage(source, 0, 0);
	if (id === 'photo-caption') {
		if (Math.min(w, h) < 24) throw Error('Use an image at least 24 pixels wide and tall.');
		const gap = Math.max(1, Math.floor(Math.min(w, h) * 0.02));
		const font = Math.max(6, Math.round(Math.min(w, h) * 0.05));
		ctx.font = font + 'px sans-serif';
		const label = Math.min(w - gap * 2, Math.ceil(ctx.measureText(arg).width) + 2 * gap);
		const x = second.endsWith('right') ? w - label - gap : gap,
			y = second.startsWith('Top') ? gap : h - gap * 3 - font;
		ctx.fillStyle = 'rgba(0,0,0,.56)';
		ctx.fillRect(x, y, label, 2 * gap + font);
		ctx.fillStyle = 'white';
		ctx.textBaseline = 'middle';
		ctx.fillText(arg, x + gap, y + gap + font / 2, label - 2 * gap);
	} else if (id !== 'photo-reflect') {
		const image = ctx.getImageData(0, 0, w, h),
			p = image.data;
		const a = rgb(arg),
			b = rgb(second ?? '');
		for (let i = 0; i < p.length; i += 4) {
			const light = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2];
			if (id === 'photo-alpha') {
				if (
					(p[i] - a[0]) ** 2 + (p[i + 1] - a[1]) ** 2 + (p[i + 2] - a[2]) ** 2 <=
					Number(second) ** 2
				)
					p[i + 3] = 0;
			} else if (id === 'photo-duo') p.set(duotone(light, a, b), i);
			else if (id === 'photo-ink') p[i] = p[i + 1] = p[i + 2] = light < n ? 0 : 255;
			else if (id === 'photo-tone')
				for (let k = 0; k < 3; k++)
					p[i + k] = (p[i + k] - 128) * (1 + Number(second) / 100) + 128 + n;
		}
		ctx.putImageData(image, 0, 0);
	}
	return ctx;
}
function extract(ctx: OffscreenCanvasRenderingContext2D, id: string, arg: string) {
	const { width, height } = ctx.canvas;
	const pixels = ctx.getImageData(0, 0, width, height).data;
	if (id === 'photo-palette') {
		const colors = tones(pixels).slice(0, +arg);
		if (!colors.length) throw Error('There are no visible pixels to sample.');
		return { ...textFile(colors.join('\n')), colors };
	}
	const ramp = '@%#*+=-:. ';
	let lines = '';
	for (let i = 0; i < pixels.length; i += 4) {
		const light = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
		const overWhite = 255 - ((255 - light) * pixels[i + 3]) / 255;
		lines += ramp[Math.round((overWhite / 255) * (ramp.length - 1))];
		if ((i / 4 + 1) % width === 0) lines += '\n';
	}
	return textFile(lines);
}
export async function processPhoto(id: string, files: File[], args: string[]): Promise<Output> {
	const sheet = id === 'photo-sheet';
	const cols = sheet ? Math.min(+args[0], files.length) : 1;
	let ctx = sheet ? surface(cols * 320, Math.ceil(files.length / cols) * 240) : undefined;
	if (ctx) {
		ctx.fillStyle = '#ffffff';
		ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	}
	for (const [i, file] of files.entries()) {
		if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
			throw Error('Choose a PNG, JPEG or WebP image.');
		const image = await createImageBitmap(file).catch(() => {
			throw Error('This image could not be read. Try another PNG, JPEG or WebP file.');
		});
		try {
			const w = image.width,
				h = image.height;
			dimensions(w, h, 24000000);
			if (sheet && ctx) {
				const scale = Math.min(304 / w, 224 / h);
				ctx.drawImage(
					image,
					320 * (i % cols) + (320 - w * scale) / 2,
					240 * Math.floor(i / cols) + (240 - h * scale) / 2,
					w * scale,
					h * scale
				);
			} else ctx = draw(id, image, args);
		} finally {
			image.close();
		}
	}
	if (!ctx) throw Error('Choose an image first.');
	if (id === 'photo-ascii' || id === 'photo-palette') return extract(ctx, id, args[0]);
	return {
		blob: await ctx.canvas.convertToBlob({ type: 'image/png' }),
		extension: 'png',
		detail: ctx.canvas.width + ' × ' + ctx.canvas.height + ' px'
	};
}
