import { bech32, bech32m, createBase58check } from '@scure/base';
import { keccak256 } from 'ethereum-cryptography/keccak';
import { ripemd160 } from 'ethereum-cryptography/ripemd160';
import { secp256k1 } from 'ethereum-cryptography/secp256k1';
import { sha256 } from 'ethereum-cryptography/sha256';
import { bytesToHex, hexToBytes } from 'ethereum-cryptography/utils';
import { toChecksumAddress } from '../../utils/key-generation';

const base58 = createBase58check(sha256);
export const examples = {
	btc: 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4',
	eth: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
	point: '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798'
};

type Bitcoin = {
	network: 'btc';
	address: string;
	kind: string;
	script: string;
	exposure: 'keyHash' | 'scriptHash' | 'outputKey' | 'unknown';
	encoding: 'Base58Check' | 'Bech32' | 'Bech32m';
};
type Ethereum = {
	network: 'eth';
	address: string;
	proof: 'verified' | 'uniform';
	exposure: 'account';
};

function bitcoin(input: string): Bitcoin {
	if (!/^bc1/i.test(input)) {
		if (!/^[13][1-9A-HJ-NP-Za-km-z]{25,34}$/.test(input)) throw Error();
		const payload = base58.decode(input);
		if (payload.length !== 21 || (payload[0] !== 0 && payload[0] !== 5)) throw Error();
		const pkh = payload[0] === 0;
		const hash = bytesToHex(payload.slice(1));
		const script = pkh ? '76a914' + hash + '88ac' : 'a914' + hash + '87';
		return {
			network: 'btc',
			address: input,
			script,
			kind: pkh ? 'P2PKH' : 'P2SH',
			exposure: pkh ? 'keyHash' : 'scriptHash',
			encoding: 'Base58Check'
		};
	}
	// BIP 350 pairs v0 with Bech32 and v1–16 with Bech32m.
	const v0 = bech32.decodeUnsafe(input);
	const decoded = v0 ?? bech32m.decodeUnsafe(input);
	if (!decoded || decoded.prefix !== 'bc') throw Error();
	const [version, ...data] = decoded.words;
	if (version === undefined || version > 16 || (version === 0) !== Boolean(v0)) throw Error();
	const program = bech32.fromWords(data);
	const length = program.length;
	if (length < 2 || length > 40) throw Error();
	const script = bytesToHex(Uint8Array.of(version === 0 ? 0 : 0x50 + version, length, ...program));
	const base = { script, network: 'btc' as const, address: input.toLowerCase() };
	if (version === 0) {
		if (length !== 20 && length !== 32) throw Error();
		return {
			...base,
			encoding: 'Bech32',
			kind: length === 20 ? 'P2WPKH' : 'P2WSH',
			exposure: length === 20 ? 'keyHash' : 'scriptHash'
		};
	}
	if (version === 1 && length === 32)
		return { ...base, encoding: 'Bech32m', kind: 'P2TR', exposure: 'outputKey' };
	return { ...base, encoding: 'Bech32m', kind: 'SegWit v' + version, exposure: 'unknown' };
}

function ethereum(input: string): Ethereum {
	if (!/^0x[0-9a-fA-F]{40}$/.test(input)) throw Error();
	const body = input.slice(2);
	const address = toChecksumAddress(body);
	const mixed = /[a-f]/.test(body) && /[A-F]/.test(body);
	if (mixed && input !== address) throw Error();
	return { network: 'eth', address, exposure: 'account', proof: mixed ? 'verified' : 'uniform' };
}

function publicPoint(input: string) {
	const hex = input.replace(/^0x/, '');
	// SEC1 only. Bare 32-byte x coordinates cannot be distinguished from raw private keys.
	if (!/^(?:0[23][a-f\d]{64}|04[a-f\d]{128})$/i.test(hex)) throw Error();
	const bytes = hexToBytes(hex);
	const point = secp256k1.ProjectivePoint.fromHex(bytes);
	const btc = base58.encode(Uint8Array.of(0, ...ripemd160(sha256(bytes))));
	const eth = toChecksumAddress(bytesToHex(keccak256(point.toRawBytes(false).slice(1)).slice(-20)));
	return { btc, eth };
}

export function inspect(slug: string, value: string) {
	const input = value.trim();
	if (!input || input.length > 132) throw Error();
	switch (slug) {
		case 'bitcoin-address':
		case 'bitcoin-address-type':
			return bitcoin(input);
		case 'ethereum-address':
		case 'ethereum-checksum':
			return ethereum(input);
		case 'quantum-risk':
		case 'public-key-exposure':
			return input.startsWith('0x') ? ethereum(input) : bitcoin(input);
		case 'public-key-to-address':
			return publicPoint(input);
		default:
			throw Error();
	}
}
