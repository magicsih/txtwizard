import { describe, expect, it } from 'vitest';

import { encryptText, importAesKey, type AesAlgorithm } from '$lib/utils/crypto';
import { aesOutputBytes, encodedLength, exampleLengths } from './lengths';

const modes: [AesAlgorithm, number][] = [
	['AES-GCM', 12],
	['AES-CBC', 16]
];

describe('AES output length explained on the encryption page', () => {
	it.each(modes)(
		'matches real %s output for every documented text length',
		async (algorithm, ivSize) => {
			const key = await importAesKey('00'.repeat(16), algorithm, 'hex');
			for (const bytes of [0, 5, 15, 16, 17, 100]) {
				for (const encoding of ['hex', 'base64'] as const) {
					const iv = Buffer.alloc(ivSize).toString(encoding);
					const output = await encryptText({
						algorithm,
						encoding,
						key,
						iv,
						plainText: 'a'.repeat(bytes)
					});
					expect(Buffer.from(output, encoding).length).toBe(aesOutputBytes(algorithm, bytes));
					expect(output.length).toBe(encodedLength(encoding, aesOutputBytes(algorithm, bytes)));
				}
			}
		}
	);

	it('shows Hello as 21 bytes with GCM and 16 bytes with CBC', () => {
		expect(exampleLengths[0]).toEqual({
			text: 5,
			gcm: { bytes: 21, base64: 28, hex: 42 },
			cbc: { bytes: 16, base64: 24, hex: 32 }
		});
	});
});
