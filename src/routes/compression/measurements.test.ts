import { brotliCompressSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

import { brotliBytes, jsonSample, jsonSampleSource, measurements } from './measurements';

describe('compression sizes shown on the compression page', () => {
	it('keeps the printed JSON sample source in sync with the measured sample', () => {
		expect(new Function('return ' + jsonSampleSource)()).toBe(jsonSample);
	});

	it('uses real Brotli sizes', () => {
		expect(brotliCompressSync(Buffer.from('Hello')).length).toBe(brotliBytes.hello);
		expect(brotliCompressSync(Buffer.from(jsonSample)).length).toBe(brotliBytes.json);
	});

	it('shows the documented wrapper sizes around the same Deflate data', () => {
		for (const row of measurements) {
			expect(row.gzip - row.deflate).toBe(18);
			expect(row.zlib - row.deflate).toBe(6);
			expect(row.zip - row.deflate).toBeGreaterThan(100);
		}
		expect(measurements).toEqual([
			{ name: 'Hello', original: 5, gzip: 25, deflate: 7, zlib: 13, zip: 121, brotli: 9 },
			{
				name: 'JSON sample',
				original: 793,
				gzip: 169,
				deflate: 151,
				zlib: 157,
				zip: 265,
				brotli: 123
			}
		]);
	});
});
