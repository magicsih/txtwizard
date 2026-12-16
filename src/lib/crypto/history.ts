import { inspect } from './address/inspect';

export type Network = 'btc' | 'eth';
export type Finding = 'spent' | 'nonce' | 'code' | 'empty';

export async function lookup(
	network: Network,
	address: string,
	signal: AbortSignal
): Promise<Finding> {
	const target = inspect('quantum-risk', address);
	if (!('network' in target) || target.network !== network || target.address !== address)
		throw Error();
	const options: RequestInit = {
		signal,
		credentials: 'omit',
		cache: 'no-store',
		referrerPolicy: 'no-referrer',
		redirect: 'error'
	};
	if (network === 'btc') {
		const res = await fetch(
			'https://blockstream.info/api/address/' + encodeURIComponent(address),
			options
		);
		if (!res.ok) throw Error();
		const stats = await res.json();
		const counts = [stats.chain_stats?.spent_txo_count, stats.mempool_stats?.spent_txo_count];
		if (stats.address !== address || !counts.every((n) => Number.isSafeInteger(n) && n >= 0))
			throw Error();
		return counts.some((n) => n > 0) ? 'spent' : 'empty';
	}
	async function rpc(id: number, method: string, params: string[]): Promise<string> {
		const res = await fetch('https://ethereum-rpc.publicnode.com', {
			...options,
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ jsonrpc: '2.0', id, method, params })
		});
		if (!res.ok) throw Error();
		const data = await res.json();
		if (
			data.jsonrpc !== '2.0' ||
			data.id !== id ||
			'error' in data ||
			typeof data.result !== 'string'
		)
			throw Error();
		return data.result;
	}
	if ((await rpc(1, 'eth_chainId', [])) !== '0x1') throw Error();
	const code = await rpc(2, 'eth_getCode', [address, 'latest']);
	if (!/^0x(?:[a-f0-9]{2})*$/i.test(code)) throw Error();
	if (code !== '0x') return 'code';
	const nonce = await rpc(3, 'eth_getTransactionCount', [address, 'latest']);
	if (!/^0x(?:0|[1-9a-f][a-f0-9]*)$/i.test(nonce)) throw Error();
	return nonce === '0x0' ? 'empty' : 'nonce';
}
