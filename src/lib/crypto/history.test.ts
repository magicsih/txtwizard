import { afterEach, expect, it, vi } from 'vitest';
import { examples } from './address/inspect';
import { lookup } from './history';

const signal = new AbortController().signal;
function respond(...values: unknown[]) {
	const send = vi.fn(async () => Response.json(values.shift()));
	vi.stubGlobal('fetch', send);
	return send;
}
afterEach(() => vi.unstubAllGlobals());
it('never looks up arbitrary paths, invalid checksums or another network', async () => {
	const send = respond();
	for (const addr of [examples.eth, examples.btc + 'x', '../address', '0'.repeat(64)]) {
		await expect(lookup('btc', addr, signal)).rejects.toThrow();
	}
	expect(send).not.toHaveBeenCalled();
});
it('requires complete, matching Bitcoin stats and accounts for pending spends', async () => {
	const stats = {
		address: examples.btc,
		chain_stats: { spent_txo_count: 0 },
		mempool_stats: { spent_txo_count: 1 }
	};
	const send = respond(
		stats,
		{ ...stats, address: 'other' },
		{ ...stats, mempool_stats: {} },
		{ ...stats, chain_stats: { spent_txo_count: -1 } }
	);
	expect(await lookup('btc', examples.btc, signal)).toBe('spent');
	expect(send).toHaveBeenCalledWith(
		'https://blockstream.info/api/address/' + examples.btc,
		expect.objectContaining({
			referrerPolicy: 'no-referrer',
			credentials: 'omit',
			cache: 'no-store',
			redirect: 'error',
			signal
		})
	);
	for (let i = 0; i < 3; i++) await expect(lookup('btc', examples.btc, signal)).rejects.toThrow();
});
it('distinguishes code and nonce and rejects unverifiable RPC responses', async () => {
	const chain = { jsonrpc: '2.0', id: 1, result: '0x1' };
	const code = { ...chain, id: 2, result: '0x' };
	const nonce = { ...chain, id: 3 };
	respond(
		chain,
		code,
		nonce,
		chain,
		{ ...code, result: '0xef0100' },
		chain,
		code,
		{ ...nonce, result: '0x00' },
		chain,
		{ ...code, id: 1 },
		{ ...chain, result: '0x5' },
		{ ...chain, error: {} }
	);
	expect(await lookup('eth', examples.eth, signal)).toBe('nonce');
	expect(await lookup('eth', examples.eth, signal)).toBe('code');
	for (let i = 0; i < 4; i++) await expect(lookup('eth', examples.eth, signal)).rejects.toThrow();
});
