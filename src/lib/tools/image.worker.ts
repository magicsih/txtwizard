import { dimensions, fit, validateBatch } from './image';
import { zipSync } from 'fflate';
import { Buffer } from 'buffer';

async function convert(id: string, file: File, limit: number, bitmap?: ImageBitmap) {
	const original = file.name.replace(/\.[^.]+$/, '');
	const image =
		bitmap ??
		(id === 'heic-jpg'
			? await (await import('heic-to/next')).heicTo({ blob: file, type: 'bitmap' })
			: await createImageBitmap(file));
	try {
		const [w, h] = dimensions(image.width, image.height, id === 'resize' ? limit : 24000000);
		const jpeg = ['heic-jpg', 'png-jpg', 'compress'].includes(id);
		function render(width: number, height: number, square = false) {
			const canvas = new OffscreenCanvas(width, height);
			const ctx = canvas.getContext('2d');
			if (!ctx) throw Error();
			if (jpeg || id === 'app-icons') {
				ctx.fillStyle = '#fff';
				ctx.fillRect(0, 0, width, height);
			}
			const scale = Math.min(width / image.width, height / image.height);
			const dx = square ? image.width * scale : width,
				dy = square ? image.height * scale : height;
			ctx.drawImage(image, (width - dx) / 2, (height - dy) / 2, dx, dy);
			return canvas;
		}
		if (['app-icons', 'favicon'].includes(id)) {
			const icons: Record<string, Uint8Array> = {};
			for (const n of id === 'favicon' ? [16, 32, 48, 180] : [48, 72, 96, 144, 192, 512, 1024]) {
				icons['icon-' + n + '.png'] = new Uint8Array(
					await (await render(n, n, true).convertToBlob()).arrayBuffer()
				);
			}
			return {
				blob: new Blob([new Uint8Array(zipSync(icons, { level: 0 }))], { type: 'application/zip' }),
				name: original + '-' + id + '.zip'
			};
		}
		if (id === 'image-base64') {
			if (file.size > 4 * 1024 * 1024 || !/^image\/(png|jpeg|webp)$/.test(file.type)) throw Error();
			return {
				text:
					'data:' +
					file.type +
					';base64,' +
					Buffer.from(await file.arrayBuffer()).toString('base64'),
				name: original
			};
		}
		const canvas = render(w, h);
		const encode = (quality: number) =>
			canvas.convertToBlob({ type: jpeg ? 'image/jpeg' : 'image/png', quality });
		const blob = id === 'compress' ? await fit(limit * 1000, encode) : await encode(0.92);
		return { blob, name: original + '-' + id + (jpeg ? '.jpg' : '.png'), width: w, height: h };
	} finally {
		image.close();
	}
}
self.onmessage = async ({ data: { id, files, limit, bitmap } }) => {
	try {
		validateBatch(files);
		const item = await convert(id, files[0], limit, bitmap);
		self.postMessage(item);
	} catch (error) {
		self.postMessage({
			error:
				error instanceof Error && error.message.startsWith('Target too small')
					? error.message
					: 'Choose a valid image of up to 24 megapixels in the indicated format.'
		});
	}
};
