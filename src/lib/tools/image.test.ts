import { it, expect } from 'vitest';
import { dimensions, validateBatch, fit } from './image';
it('fits the longest side without upscaling', () => {
	expect(dimensions(900, 1200, 600)).toEqual([450, 600]);
	expect(dimensions(40, 20, 100)).toEqual([40, 20]);
	expect(() => dimensions(6000, 6000, 100)).toThrow();
});
it('limits batches', () => {
	expect(() => validateBatch(Array(21).fill({ size: 2 }))).toThrow();
	expect(() => validateBatch([{ size: 52428801 }])).toThrow();
});
it('checks bytes rather than rounding', async () => {
	const found = await fit(100000, async (q) => new Blob([new Uint8Array(Math.ceil(150000 * q))]));
	expect(found.size).toBeLessThanOrEqual(100000);
	expect(found.size).toBeGreaterThan(97000);
	await expect(fit(100000, async () => new Blob([new Uint8Array(100001)]))).rejects.toThrow();
});
