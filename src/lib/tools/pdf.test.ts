import { it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { range, assemble } from './pdf';
it('validates ranges and preserves order', () => {
	expect(range('3,1-2', 3)).toEqual([2, 0, 1]);
	for (const s of ['0', '3-2', '4', '1,1', '1-100000000']) expect(() => range(s, 3)).toThrow();
});
it('reorders and rotates without mutating the input', async () => {
	const input = await PDFDocument.create();
	input.addPage([100, 200]);
	input.addPage([300, 400]);
	const result = await PDFDocument.load(
		await assemble(
			[input],
			[
				{ doc: 0, index: 1, angle: 90 },
				{ doc: 0, index: 0, angle: 0 }
			]
		)
	);
	expect(result.getPage(0).getWidth()).toBe(300);
	expect(result.getPage(0).getRotation().angle).toBe(90);
	expect(input.getPage(1).getRotation().angle).toBe(0);
});
