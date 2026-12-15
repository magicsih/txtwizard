import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { textFile, type Output } from './result';
export async function readDocument(
	id: string,
	file: File,
	values: string[],
	signal: AbortSignal
): Promise<Output> {
	const pdf = await import('pdfjs-dist');
	pdf.GlobalWorkerOptions.workerSrc = worker;
	const bytes = await file.arrayBuffer();
	signal.throwIfAborted();
	const task = pdf.getDocument({ data: bytes, stopAtErrors: true, maxImageSize: 24000000 });
	const stop = () => void task.destroy();
	signal.addEventListener('abort', stop, { once: true });
	try {
		const doc = await task.promise;
		if (doc.numPages > 100) throw Error('Use a document of at most 100 pages.');
		if (id === 'pdf-picture') {
			if (+values[0] > doc.numPages) throw Error('Choose a page from 1 to ' + doc.numPages + '.');
			const page = await doc.getPage(+values[0]);
			const { width, height } = page.getViewport({ scale: 1 });
			const viewport = page.getViewport({ scale: Math.min(2, 3200 / Math.max(width, height)) });
			const canvas = document.createElement('canvas');
			canvas.width = Math.ceil(viewport.width);
			canvas.height = Math.ceil(viewport.height);
			await page.render({ canvas, viewport }).promise;
			const blob = await new Promise<Blob>((ok, reject) =>
				canvas.toBlob((b) => (b ? ok(b) : reject()))
			);
			return { blob, extension: 'png', detail: canvas.width + ' × ' + canvas.height + ' px' };
		}
		let text = '';
		for (let i = 1; i <= doc.numPages; i++) {
			const page = await doc.getPage(i);
			const content = await page.getTextContent();
			for (const item of content.items)
				if ('str' in item) text += item.str + (item.hasEOL ? '\n' : ' ');
			text += '\n\n';
			page.cleanup();
			if (text.length > 5000000)
				throw Error('Choose a file with fewer than five million characters.');
		}
		if (!text.trim()) throw Error('No selectable text found. Scans need OCR first.');
		return textFile(text.trim());
	} finally {
		signal.removeEventListener('abort', stop);
		if (!signal.aborted) await task.destroy();
	}
}
