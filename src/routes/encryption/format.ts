import type { BinaryEncoding } from '$lib/utils/crypto';

// Buffer accepts truncated hex pairs and ignores non-alphabet Base64 characters.
// Validate before converting any of the fields so a failed switch preserves all inputs.
export function validBinary(value: string, encoding: BinaryEncoding) {
	if (encoding === 'hex') return value.length % 2 === 0 && /^[\da-f]+$/i.test(value);
	value = value.replace(/\s+/g, '');
	if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(value)) return false;
	return value.endsWith('=') ? value.length % 4 === 0 : value.length % 4 !== 1;
}
