import { describe, expect, it } from 'vitest';

import { secp256k1 } from 'ethereum-cryptography/secp256k1';

import { deriveKeysFromNumericInput, generateRandomKeyPair } from './key-generation';

describe('deriveKeysFromNumericInput', () => {
	it('derives deterministic ETH and BTC outputs from numeric input', () => {
		const result = deriveKeysFromNumericInput('1');
		expect(result.privateKey).toBe(
			'0x0000000000000000000000000000000000000000000000000000000000000001'
		);
		expect(result.address).toBe('0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf');
		expect(result.btcAddress).toBe('1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH');
	});
});

// Formats described in the key generator page's answers.
describe('documented key formats', () => {
	it('shows the public example key 1 in compressed WIF', () => {
		expect(deriveKeysFromNumericInput('1').btcPrivateKey).toBe(
			'KwDiBf89QgGbjEhKnhXJuH7LrciVrZi3qYjgd9M7rFU73sVHnoWn'
		);
	});

	it('creates 52-character WIF starting with K or L, 33-byte BTC and 65-byte ETH public keys', () => {
		for (let i = 0; i < 20; i++) {
			const keys = generateRandomKeyPair();
			expect(keys.btcPrivateKey).toMatch(/^[KL][1-9A-HJ-NP-Za-km-z]{51}$/);
			expect(keys.btcAddress).toMatch(/^1/);
			expect(keys.btcPublicKey).toMatch(/^0[23][0-9a-f]{64}$/);
			expect(keys.publicKey).toMatch(/^0x04[0-9a-f]{128}$/);
			expect(keys.privateKey).toMatch(/^0x[0-9a-f]{64}$/);
		}
	});

	it('accepts 1 to n - 1, about 1.16 x 10^77 keys', () => {
		expect(Number(secp256k1.CURVE.n - 1n).toExponential(2)).toBe('1.16e+77');
		expect(() => deriveKeysFromNumericInput('0')).toThrow();
		expect(() => deriveKeysFromNumericInput(secp256k1.CURVE.n.toString())).toThrow();
		expect(() => deriveKeysFromNumericInput((secp256k1.CURVE.n - 1n).toString())).not.toThrow();
	});
});
