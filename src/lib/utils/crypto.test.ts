import { describe, expect, it } from 'vitest';

import { convertEncoding, importAesKey, encryptText, decryptText } from './crypto';

describe('convertEncoding', () => {
	it('converts base64 to hex', () => {
		const base64 = Buffer.from('hello').toString('base64');
		const hex = convertEncoding(base64, 'base64', 'hex');
		expect(hex).toBe(Buffer.from('hello').toString('hex'));
	});

	it('converts hex to base64', () => {
		const hex = Buffer.from('hello').toString('hex');
		const base64 = convertEncoding(hex, 'hex', 'base64');
		expect(base64).toBe(Buffer.from('hello').toString('base64'));
	});

	it('round-trips base64 -> hex -> base64', () => {
		const original = Buffer.from('test data 123').toString('base64');
		const hex = convertEncoding(original, 'base64', 'hex');
		const back = convertEncoding(hex, 'hex', 'base64');
		expect(back).toBe(original);
	});
});

describe('importAesKey', () => {
	it('imports a valid 128-bit AES-GCM key (base64)', async () => {
		const key = Buffer.alloc(16, 0xab).toString('base64');
		const cryptoKey = await importAesKey(key, 'AES-GCM', 'base64');
		expect(cryptoKey).toBeTruthy();
		expect(cryptoKey.algorithm.name).toBe('AES-GCM');
	});

	it('imports a valid 256-bit AES-CBC key (hex)', async () => {
		const key = Buffer.alloc(32, 0xcd).toString('hex');
		const cryptoKey = await importAesKey(key, 'AES-CBC', 'hex');
		expect(cryptoKey).toBeTruthy();
		expect(cryptoKey.algorithm.name).toBe('AES-CBC');
	});

	it('rejects an invalid key size', async () => {
		const key = Buffer.alloc(7, 0x01).toString('base64');
		await expect(importAesKey(key, 'AES-GCM', 'base64')).rejects.toThrow();
	});
});

describe('encryptText + decryptText', () => {
	it('round-trips plaintext via AES-GCM (base64)', async () => {
		const keyBuf = Buffer.alloc(16, 0x11);
		const ivBuf = Buffer.alloc(12, 0x22);
		const key = keyBuf.toString('base64');
		const iv = ivBuf.toString('base64');
		const encoding = 'base64' as const;
		const algorithm = 'AES-GCM' as const;

		const cryptoKey = await importAesKey(key, algorithm, encoding);
		const encrypted = await encryptText({ algorithm, encoding, key: cryptoKey, iv, plainText: 'hello world' });
		const decrypted = await decryptText({ algorithm, encoding, key: cryptoKey, iv, encryptedText: encrypted });

		expect(decrypted).toBe('hello world');
	});

	it('round-trips plaintext via AES-CBC (hex)', async () => {
		const keyBuf = Buffer.alloc(16, 0x33);
		const ivBuf = Buffer.alloc(16, 0x44);
		const key = keyBuf.toString('hex');
		const iv = ivBuf.toString('hex');
		const encoding = 'hex' as const;
		const algorithm = 'AES-CBC' as const;

		const cryptoKey = await importAesKey(key, algorithm, encoding);
		const encrypted = await encryptText({ algorithm, encoding, key: cryptoKey, iv, plainText: 'test message' });
		const decrypted = await decryptText({ algorithm, encoding, key: cryptoKey, iv, encryptedText: encrypted });

		expect(decrypted).toBe('test message');
	});
});

// Behaviour described in the decryption page's "What happens if the IV is wrong?" answer.
describe('decrypting with the wrong IV or a damaged GCM message', () => {
	const encoding = 'hex' as const;
	const key = '00'.repeat(16);
	const text = 'First block here. The rest of this sentence stays readable.';

	async function encrypt(algorithm: 'AES-GCM' | 'AES-CBC', iv: string) {
		const cryptoKey = await importAesKey(key, algorithm, encoding);
		const encryptedText = await encryptText({
			algorithm,
			encoding,
			key: cryptoKey,
			iv,
			plainText: text
		});
		return { cryptoKey, encryptedText };
	}

	it('CBC changes only the first character when one IV character changes', async () => {
		const algorithm = 'AES-CBC' as const;
		const { cryptoKey, encryptedText } = await encrypt(algorithm, '00'.repeat(16));
		const wrongIv = '1' + '0'.repeat(31);
		const result = await decryptText({
			algorithm,
			encoding,
			key: cryptoKey,
			iv: wrongIv,
			encryptedText
		});
		expect(result[0]).not.toBe(text[0]);
		expect(result.slice(1)).toBe(text.slice(1));
	});

	it('CBC rejects a short message decrypted with a completely different IV', async () => {
		const algorithm = 'AES-CBC' as const;
		const cryptoKey = await importAesKey(key, algorithm, encoding);
		const encryptedText = await encryptText({
			algorithm,
			encoding,
			key: cryptoKey,
			iv: '00'.repeat(16),
			plainText: 'Hello'
		});
		await expect(
			decryptText({ algorithm, encoding, key: cryptoKey, iv: 'ab'.repeat(16), encryptedText })
		).rejects.toThrow();
	});

	it('GCM rejects a wrong IV, a missing tag and a changed byte', async () => {
		const algorithm = 'AES-GCM' as const;
		const iv = '00'.repeat(12);
		const { cryptoKey, encryptedText } = await encrypt(algorithm, iv);
		const flip = (encryptedText[0] === '0' ? '1' : '0') + encryptedText.slice(1);
		const attempts = [
			{ iv: '1' + '0'.repeat(23), encryptedText },
			{ iv, encryptedText: encryptedText.slice(0, -32) },
			{ iv, encryptedText: flip }
		];
		for (const attempt of attempts) {
			await expect(
				decryptText({ algorithm, encoding, key: cryptoKey, ...attempt })
			).rejects.toThrow();
		}
	});
});
