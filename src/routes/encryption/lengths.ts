import { AES_ALGORITHM_CONFIG, type AesAlgorithm, type BinaryEncoding } from '$lib/utils/crypto';

const BLOCK_BYTES = 16;
const GCM_TAG_BYTES = 16;

// Web Crypto appends a 16-byte tag to GCM output and pads CBC to the next full block (PKCS#7).
export function aesOutputBytes(algorithm: AesAlgorithm, plainBytes: number) {
	if (algorithm === 'AES-GCM') return plainBytes + GCM_TAG_BYTES;
	return (Math.floor(plainBytes / BLOCK_BYTES) + 1) * BLOCK_BYTES;
}

export function encodedLength(encoding: BinaryEncoding, bytes: number) {
	return encoding === 'hex' ? bytes * 2 : Math.ceil(bytes / 3) * 4;
}

function encoded(bytes: number) {
	return { bytes, base64: encodedLength('base64', bytes), hex: encodedLength('hex', bytes) };
}

export const exampleLengths = [5, 16, 100].map((text) => ({
	text,
	gcm: encoded(aesOutputBytes('AES-GCM', text)),
	cbc: encoded(aesOutputBytes('AES-CBC', text))
}));

export const keyLengths = [
	...AES_ALGORITHM_CONFIG['AES-GCM'].keySizes.map((bytes) => ({
		name: `AES-${bytes * 8} key`,
		...encoded(bytes)
	})),
	{ name: 'AES-GCM IV', ...encoded(AES_ALGORITHM_CONFIG['AES-GCM'].ivSize) },
	{ name: 'AES-CBC IV', ...encoded(AES_ALGORITHM_CONFIG['AES-CBC'].ivSize) }
];
