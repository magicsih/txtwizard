import { PDFDocument, PDFPage, PageSizes, StandardFonts, degrees, rgb } from 'pdf-lib';
import { range } from '$lib/tools/pdf';
import { textFile, type Output } from './result';
export async function samplePdf() {
	const pdf = await PDFDocument.create();
	for (let i = 1; i <= 3; i++) {
		const page = pdf.addPage([620, 420]);
		page.drawRectangle({ x: 0, y: 0, width: 620, height: 420, color: rgb(0.92, 0.97, 0.94) });
		page.drawText('Garden notes ' + i, { x: 46, y: 300, size: 34, color: rgb(0.04, 0.25, 0.32) });
		page.drawText(['Basil and thyme', 'Sage and rosemary', 'Mint and cilantro'][i - 1], {
			x: 46,
			y: 240,
			size: 20
		});
		if (i === 1) {
			const field = pdf.getForm().createTextField('author');
			field.setText('Alex');
			field.addToPage(page, { x: 46, y: 130, width: 230, height: 30 });
		}
	}
	return pdf.save();
}
async function layout(pages: PDFPage[], args: string[], count: number) {
	const result = await PDFDocument.create();
	const [a, b] = args[0] === 'A4' ? PageSizes.A4 : PageSizes.Letter;
	const [width, height] = count === 1 ? [a, b] : [b, a];
	const dx = count === 1 ? width : width / 2,
		dy = count === 4 ? height / 2 : height;
	for (let i = 0; i < pages.length; i += count) {
		const dest = result.addPage([width, height]);
		for (const [j, page] of pages.slice(i, i + count).entries()) {
			if (!page.node.Contents()) continue;
			const { x, y, width: w, height: h } = page.getCropBox();
			const embed = await result.embedPage(page, { left: x, bottom: y, right: x + w, top: y + h });
			const scale = Math.min((dx - 28) / w, (dy - 28) / h);
			dest.drawPage(embed, {
				x: (j % 2) * dx + (dx - scale * w) / 2,
				y: height - (Math.floor(j / 2) + 1) * dy + (dy - scale * h) / 2,
				width: scale * w,
				height: scale * h
			});
		}
	}
	return result;
}
function select(value: string, count: number) {
	try {
		return range(value, count);
	} catch {
		throw Error(
			'Choose distinct pages from 1 to ' + count + '. Use commas or a range such as 1-2.'
		);
	}
}

export async function processPdf(id: string, bytes: Uint8Array, args: string[]): Promise<Output> {
	let doc = await PDFDocument.load(bytes, {
		updateMetadata: false,
		throwOnInvalidObject: true
	}).catch(() => {
		throw Error('Choose a valid, unencrypted PDF file.');
	});
	const pages = doc.getPages(),
		n = pages.length;
	if (!n || n > 100) throw Error('Use a document with 1 to 100 pages.');
	const [value, other] = args;
	if (id === 'pdf-sizes') {
		const rows = pages.map((p, i) => {
			const { width, height } = p.getCropBox();
			return [i + 1, width.toFixed(2), height.toFixed(2), p.getRotation().angle].join(',');
		});
		return textFile(['Page,Width pt,Height pt,Rotation degrees', ...rows].join('\n'), 'csv');
	}
	if (
		['pdf-folios', 'pdf-stamp', 'pdf-handout', 'pdf-paper', 'pdf-spreads'].includes(id) &&
		pages.some((p) => p.getRotation().angle % 360 !== 0)
	)
		throw Error('Use pages with no rotation for this operation.');
	if (id === 'pdf-info') {
		doc.setTitle(value);
		doc.setAuthor(other);
	} else if (id === 'pdf-blanks') {
		const page = pages[+value - 1];
		if (!page) throw Error('Choose a page from 1 to ' + n + '.');
		const { width, height } = page.getSize();
		doc.insertPage(+value, [width, height]).setRotation(page.getRotation());
	} else if (id === 'pdf-drop' || id === 'pdf-repeat') {
		const indices = select(value, n).sort((a, b) => b - a);
		if (id === 'pdf-drop' && indices.length === n) throw Error('Keep at least one page.');
		const copies = id === 'pdf-repeat' ? await doc.copyPages(doc, indices) : [];
		for (const [i, index] of indices.entries()) {
			if (id === 'pdf-drop') doc.removePage(index);
			else doc.insertPage(index + 1, copies[i]);
		}
	} else if (id === 'pdf-flatten') {
		const form = doc.getForm();
		if (!form.getFields().length) throw Error('No fillable form fields found.');
		form.flatten();
	} else if (id === 'pdf-crop') {
		for (const page of pages) {
			const { x, y, width, height } = page.getCropBox(),
				m = +value;
			if (Math.min(width, height) <= m * 2)
				throw Error('Decrease the margin to leave a visible page.');
			page.setCropBox(x + m, y + m, width - 2 * m, height - 2 * m);
		}
	} else if (id === 'pdf-spreads') {
		const copies = await doc.copyPages(doc, doc.getPageIndices());
		for (let i = n - 1; i >= 0; i--) {
			const { x, y, width, height } = pages[i].getCropBox();
			const first = value === 'Left first' ? 0 : 1;
			pages[i].setCropBox(x + (first * width) / 2, y, width / 2, height);
			copies[i].setCropBox(x + ((1 - first) * width) / 2, y, width / 2, height);
			doc.insertPage(i + 1, copies[i]);
		}
	} else if (id === 'pdf-handout' || id === 'pdf-paper') {
		doc = await layout(pages, args, id === 'pdf-handout' ? +other : 1);
	} else {
		const font = await doc.embedFont(StandardFonts.Helvetica);
		function fit(s: string, w: number, size: number) {
			try {
				return Math.min(size, w / font.widthOfTextAtSize(s, 1));
			} catch {
				throw Error('Use basic Latin letters and numbers in the label.');
			}
		}
		if (id === 'pdf-cover') {
			const page = doc.insertPage(0, PageSizes.A4);
			page.drawText(value, {
				x: 60,
				y: 510,
				size: fit(value, 470, 34),
				font,
				color: rgb(0, 0.34, 0.32)
			});
			page.drawText(other, { x: 60, y: 464, size: fit(other, 470, 17), font });
		} else {
			for (const [i, page] of pages.entries()) {
				const { x, y, width, height } = page.getCropBox();
				if (id === 'pdf-stamp') {
					const size = fit(
						value,
						Math.min(width * 0.8, height * 0.9),
						Math.min(width, height) * 0.16
					);
					const w = font.widthOfTextAtSize(value, size);
					page.drawText(value, {
						font,
						x: x + width / 2 - w * 0.433 + size * 0.2,
						y: y + height / 2 - w / 4 - size * 0.33,
						size,
						rotate: degrees(30),
						opacity: 0.21,
						color: rgb(0.62, 0.06, 0.09)
					});
				} else if (id === 'pdf-folios') {
					const s = String(i + Number(value));
					const size = Math.min(fit(s, width * 0.9, 11), height * 0.08);
					page.drawText(s, {
						font,
						x: x + (width - font.widthOfTextAtSize(s, size)) / 2,
						y: y + Math.min(16, height * 0.04),
						size
					});
				} else throw Error('Choose a document operation first.');
			}
		}
	}
	const blob = new Blob([new Uint8Array(await doc.save())], { type: 'application/pdf' });
	return { blob, extension: 'pdf', detail: doc.getPageCount() + ' pages' };
}
