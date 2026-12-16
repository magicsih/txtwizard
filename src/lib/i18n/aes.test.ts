import { it, expect } from 'vitest';
import { aes } from './aes';
import { languages } from './ui';
import { validBinary } from '../../routes/encryption/format';

it('has complete, distinct AES encryption and decryption copy in every platform language', () => {
	expect(Object.keys(aes).sort()).toEqual(Object.keys(languages).sort());
	const packs = Object.values(aes);
	for (const set of packs) {
		expect(Object.keys(set)).toEqual(Object.keys(aes.en));
		expect(Object.values(set).every((s) => s.trim().length > 0)).toBe(true);
		expect(set.encryptTitle).not.toEqual(set.decryptTitle);
		expect(set.encryptDescription).toMatch(/AES-GCM/);
		expect(set.decryptDescription).toMatch(/AES-CBC/);
		expect(set.encryptWarning).toMatch(/IV/);
		expect(set.decryptWarning).toMatch(/GCM/);
	}
	expect(
		new Set(packs.flatMap((set) => [set.encryptDescription, set.decryptDescription])).size
	).toBe(32);
});
it('rejects incomplete bytes and invalid encodings rather than silently truncating input', () => {
	expect(validBinary('0afF', 'hex')).toBe(true);
	expect(validBinary('abc', 'hex')).toBe(false);
	expect(validBinary('1x', 'hex')).toBe(false);
	expect(validBinary('YQ==', 'base64')).toBe(true);
	expect(validBinary('YQ', 'base64')).toBe(true);
	expect(validBinary('QUJD\nRA==', 'base64')).toBe(true);
	expect(validBinary('Y=Q=', 'base64')).toBe(false);
	expect(validBinary('Y', 'base64')).toBe(false);
	expect(validBinary('YQ?', 'base64')).toBe(false);
});
