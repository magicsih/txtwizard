import * as fflate from 'fflate';

import { compressText } from '$lib/utils/compression';

export const jsonSampleSource =
	"JSON.stringify(Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: 'user' + (i + 1), active: i % 2 === 0 })))";

export const jsonSample = JSON.stringify(
	Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: 'user' + (i + 1), active: i % 2 === 0 }))
);

// This tool cannot create Brotli. Sizes come from Node.js zlib at its default quality 11;
// measurements.test.ts recomputes them.
export const brotliBytes = { hello: 9, json: 123 };

function measure(text: string, brotli: number) {
	const size = (algorithm: 'gzip' | 'deflate' | 'zip') =>
		compressText(text, algorithm).metrics.outputSize;
	return {
		original: fflate.strToU8(text).byteLength,
		gzip: size('gzip'),
		deflate: size('deflate'),
		zlib: fflate.zlibSync(fflate.strToU8(text), { level: 6, mem: 8 }).byteLength,
		zip: size('zip'),
		brotli
	};
}

export const measurements = [
	{ name: 'Hello', ...measure('Hello', brotliBytes.hello) },
	{ name: 'JSON sample', ...measure(jsonSample, brotliBytes.json) }
];
