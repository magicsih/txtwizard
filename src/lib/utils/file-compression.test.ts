import { gunzipSync, strFromU8, strToU8, unzipSync } from 'fflate';
import { expect, it } from 'vitest';
import { compressFile, type FileFormat } from './file-compression';

const run = (name: string, text: string, format: FileFormat) =>
	new Promise<Uint8Array>((resolve, reject) =>
		compressFile(name, strToU8(text), format, (error, data) =>
			error ? reject(error) : resolve(data)
		)
	);

it('keeps the file name and exact content in a ZIP', async () => {
	const files = unzipSync(await run('메모 1.txt', '안녕🌍\r\n', 'zip'));
	expect(Object.keys(files)).toEqual(['메모 1.txt']);
	expect(strFromU8(files['메모 1.txt'])).toBe('안녕🌍\r\n');
});
it('restores the exact content from GZIP', async () => {
	const text = 'a,b\n1,2\n'.repeat(500);
	const data = await run('data.csv', text, 'gzip');
	expect(strFromU8(gunzipSync(data))).toBe(text);
	expect(data.length).toBeLessThan(text.length / 10);
});
it('handles an empty file', async () => {
	expect(gunzipSync(await run('empty.txt', '', 'gzip')).length).toBe(0);
	expect(unzipSync(await run('empty.txt', '', 'zip'))['empty.txt'].length).toBe(0);
});
