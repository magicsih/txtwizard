import { expect, it } from 'vitest';
import { bech32, bech32m } from '@scure/base';
import { languages, type Language } from '../../i18n/ui';
import { addressDescription } from './copy';
import { inspect } from './inspect';

const legacy = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';
const segwit = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
const taproot = 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0';
const eip = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed';
const generator = '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';
const words = (version: number, size: number) => [version, ...bech32.toWords(new Uint8Array(size))];
const tools = [
	'bitcoin-address',
	'ethereum-address',
	'ethereum-checksum',
	'public-key-to-address',
	'bitcoin-address-type',
	'quantum-risk',
	'public-key-exposure'
];

it.each([
	[legacy, 'P2PKH', 'keyHash'],
	['3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', 'P2SH', 'scriptHash'],
	[segwit, 'P2WPKH', 'keyHash'],
	[bech32.encode('bc', words(0, 32)), 'P2WSH', 'scriptHash'],
	[taproot, 'P2TR', 'outputKey'],
	['bc1zw508d6qejxtdg4y5r3zarvaryvaxxpcs', 'SegWit v2', 'unknown']
])('checks Bitcoin output %s', (address, kind, exposure) => {
	for (const id of [
		'bitcoin-address',
		'bitcoin-address-type',
		'quantum-risk',
		'public-key-exposure'
	]) {
		expect(inspect(id, address)).toMatchObject({ network: 'btc', address, kind, exposure });
	}
});
it('normalizes all-uppercase SegWit and rejects wrong networks, checksum schemes, lengths and corrupt addresses', () => {
	expect(inspect('bitcoin-address', segwit.toUpperCase())).toMatchObject({ address: segwit });
	for (const value of [
		legacy.slice(0, -1) + 'b',
		segwit.toUpperCase().slice(0, 4) + segwit.slice(4),
		segwit + 'z',
		bech32m.encode('bc', words(0, 20)),
		bech32.encode('bc', words(1, 32)),
		bech32.encode('tb', words(0, 20)),
		bech32.encode('bc', words(0, 22)),
		bech32m.encode('bc', words(17, 32)),
		bech32m.encode('bc', words(2, 1)),
		bech32m.encode('bc', words(1, 41)),
		bech32.encode('bc', [...words(0, 20), 1]),
		'mipcBbFg9gMiCh81Kj8tqqdgoZub1ZJRfn'
	]) {
		expect(() => inspect('quantum-risk', value)).toThrow();
	}
});
it('checks EIP-55 before offering normalized Ethereum output', () => {
	for (const id of [
		'ethereum-address',
		'ethereum-checksum',
		'quantum-risk',
		'public-key-exposure'
	]) {
		expect(inspect(id, eip)).toMatchObject({
			network: 'eth',
			address: eip,
			proof: 'verified',
			exposure: 'account'
		});
		expect(inspect(id, eip.toLowerCase())).toMatchObject({ address: eip, proof: 'uniform' });
		expect(inspect(id, '0x' + eip.slice(2).toUpperCase())).toMatchObject({
			address: eip,
			proof: 'uniform'
		});
		for (const wrong of [eip.replace('A', 'a'), eip + '5', eip.slice(0, -1), eip.replace('5', 'z')])
			expect(() => inspect(id, wrong)).toThrow();
	}
	expect(() => inspect('bitcoin-address', eip)).toThrow();
	expect(() => inspect('ethereum-address', legacy)).toThrow();
});
it('accepts only well-formed SEC1 public points and preserves their encoding for P2PKH', () => {
	const uncompressed =
		'04' + generator.slice(2) + '483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8';
	const eth = '0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf';
	expect(inspect('public-key-to-address', generator)).toMatchObject({
		btc: '1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH',
		eth
	});
	expect(inspect('public-key-to-address', '0x' + uncompressed)).toMatchObject({
		btc: '1EHNa6Q4Jz2uvNExL497mE43ikXhwF6kZm',
		eth
	});
	for (const invalid of [
		'02' + 'f'.repeat(64),
		'04' + '0'.repeat(128),
		'05' + generator.slice(2),
		generator.slice(2),
		legacy
	])
		expect(() => inspect('public-key-to-address', invalid)).toThrow();
});
it.each(tools)('%s rejects private formats, multiple inputs and empty values', (id) => {
	for (const value of [
		'',
		'0',
		'f'.repeat(64),
		'0x' + '0'.repeat(64),
		'K' + 'q'.repeat(51),
		'test '.repeat(12),
		eip + ' ' + eip,
		legacy + '\n' + legacy
	]) {
		expect(() => inspect(id, value)).toThrow();
	}
});
it('has a specific search description per edition and task', () => {
	const descriptions = Object.keys(languages).flatMap((lang) =>
		tools.map((slug) => addressDescription(slug, lang as Language))
	);
	expect(descriptions.every((d) => d.trim().length > 0)).toBe(true);
	expect(new Set(descriptions).size).toBe(112);
});
it('shows the mainnet locking script rather than assuming the underlying script type', () => {
	expect(inspect('bitcoin-address-type', segwit)).toMatchObject({
		script: '0014751e76e8199196d454941c45d1b3a323f1433bd6'
	});
	expect(inspect('bitcoin-address-type', taproot)).toMatchObject({
		script: '5120' + generator.slice(2)
	});
	expect(inspect('bitcoin-address-type', legacy)).toMatchObject({
		script: '76a91462e907b15cbf27d5425399ebf6f0fb50ebb88f1888ac'
	});
	expect(inspect('bitcoin-address-type', '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy')).toMatchObject({
		script: 'a914b472a266d0bd89c13706a4132ccfb16f7c3b9fcb87'
	});
});

it('provides input instructions for each supported public format in every edition', async () => {
	const { messages } = await import('./messages');
	for (const lang of Object.keys(languages) as Language[]) {
		const text = messages[lang];
		expect(text.btcGuide).toContain('bc1');
		expect(text.ethGuide).toContain('0x');
		expect(text.pointGuide).toContain('P2PKH');
		expect(Object.values(text).every((value) => value.trim())).toBe(true);
	}
});
