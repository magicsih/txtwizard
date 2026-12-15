import { PDFDocument, degrees } from 'pdf-lib';
export type PageRef = { doc: number; index: number; angle: number };
export function range(input: string, n: number) {
	const out = new Set<number>();
	for (const group of input.split(',')) {
		const parts = group.trim().match(/^(\d+)(?:-(\d+))?$/);
		if (!parts) throw Error();
		const start = Number(parts[1]),
			end = Number(parts[2] ?? parts[1]);
		if (start < 1 || start > end || end > n) throw Error();
		for (let i = start - 1; i < end; i++) {
			if (out.has(i)) throw Error();
			out.add(i);
		}
	}
	return [...out];
}
export async function assemble(docs: PDFDocument[], pages: PageRef[]) {
	const result = await PDFDocument.create();
	const copied = new Map<number, Awaited<ReturnType<typeof result.copyPages>>>();
	for (const { doc } of pages)
		if (!copied.has(doc))
			copied.set(
				doc,
				await result.copyPages(
					docs[doc],
					pages.filter((p) => p.doc === doc).map((p) => p.index)
				)
			);
	for (const page of pages) {
		const target = copied.get(page.doc)?.shift();
		if (!target) throw Error();
		target.setRotation(degrees((target.getRotation().angle + page.angle) % 360));
		result.addPage(target);
	}
	return result.save();
}
