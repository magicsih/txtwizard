import { expect, it } from 'vitest';
import { compressText } from './compression';
import { decode } from './decoder';

const original = '{"n":9007199254740993,"n":1e-5,"text":"안녕 🌊,{}"}';
const zipped = compressText(original, 'gzip');
for (const input of [zipped.hex, zipped.base64]) {
	it('round trips GZIP and preserves JSON tokens ' + input.slice(0, 4), async () => {
		const result = await decode(input, 'auto');
		expect(result.text).toBe(original);
		expect(result.pretty).toBe(
			'{\n  "n": 9007199254740993,\n  "n": 1e-5,\n  "text": "안녕 🌊,{}"\n}'
		);
	});
}
it('requires explicit plain input', async () => {
	await expect(decode('SGVsbG8=', 'auto')).rejects.toThrow('format');
	expect((await decode('SGVs bG8=', 'base64')).text).toBe('Hello');
	expect((await decode('4869', 'hex')).text).toBe('Hi');
});
it('rejects broken data', async () => {
	for (const s of [
		zipped.hex.slice(0, -6),
		zipped.hex.slice(0, -16) + '00000000' + zipped.hex.slice(-8)
	])
		await expect(decode(s, 'auto')).rejects.toThrow('damaged');
	await expect(decode('ff', 'hex')).rejects.toThrow('binary');
	await expect(decode('xyz', 'hex')).rejects.toThrow('format');
});
it('bounds input and decompressed output', async () => {
	await expect(decode('A'.repeat(1048577), 'auto')).rejects.toThrow('limit');
	await expect(decode(compressText('a'.repeat(8388609), 'gzip').base64, 'auto')).rejects.toThrow(
		'limit'
	);
});
