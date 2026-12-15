import { PDFDocument } from 'pdf-lib';
import { assemble, type PageRef } from './pdf';
import { dimensions, validateBatch } from './image';
import { zipSync } from 'fflate';
const docs: PDFDocument[] = [];
async function prepare(files: File[], images: boolean) {
	validateBatch(files);
	let count = 0;
	for (const file of files) {
		let bytes = new Uint8Array(await file.arrayBuffer());
		if (images) {
			const bitmap = await createImageBitmap(file);
			const [w, h] = dimensions(bitmap.width, bitmap.height, 24000000);
			const canvas = new OffscreenCanvas(w, h);
			const ctx = canvas.getContext('2d');
			if (!ctx) throw Error();
			ctx.fillStyle = 'white';
			ctx.fillRect(0, 0, w, h);
			ctx.drawImage(bitmap, 0, 0);
			bitmap.close();
			const pdf = await PDFDocument.create();
			const jpg = await pdf.embedJpg(
				await (await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.94 })).arrayBuffer()
			);
			const scale = Math.min(1, 842 / Math.max(w, h));
			pdf.addPage([w * scale, h * scale]).drawImage(jpg, { width: w * scale, height: h * scale });
			bytes = new Uint8Array(await pdf.save());
		}
		const doc = await PDFDocument.load(bytes, { updateMetadata: false });
		count += doc.getPageCount();
		if (!doc.getPageCount() || count > 200) throw Error();
		docs.push(doc);
		self.postMessage({ bytes }, { transfer: [bytes.buffer] });
	}
	self.postMessage({ ready: true });
}
async function save(pages: PageRef[], split: boolean) {
	if (!pages.length) throw Error();
	if (!split) return assemble(docs, pages);
	const parts: Record<string, Uint8Array> = {};
	let total = 0;
	for (const [i, page] of pages.entries()) {
		const bytes = await assemble(docs, [page]);
		total += bytes.length;
		if (total > 100 * 1024 * 1024) throw Error();
		parts['page-' + String(i + 1).padStart(3, '0') + '.pdf'] = bytes;
	}
	return zipSync(parts, { level: 0 });
}
self.onmessage = async ({ data }) => {
	try {
		if (data.files) await prepare(data.files, data.images);
		else {
			const bytes = new Uint8Array(await save(data.pages, data.split));
			self.postMessage({ result: bytes }, { transfer: [bytes.buffer] });
		}
	} catch {
		self.postMessage({ error: true });
	}
};
