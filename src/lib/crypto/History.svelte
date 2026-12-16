<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Language } from '../i18n/ui';
	import { lookup, type Finding, type Network } from './history';
	import messages from './history.json';
	export let network: Network;
	export let address: string;
	export let lang: Language;
	$: text = messages[lang];
	$: provider = network === 'btc' ? 'Blockstream (Esplora)' : 'PublicNode (Ethereum)';
	let consent = false;
	let status: Finding | 'idle' | 'loading' | 'failed' = 'idle';
	let pending: AbortController | undefined;
	onDestroy(() => {
		pending?.abort();
		pending = undefined;
	});
	async function check() {
		if (!consent || pending) return;
		consent = false;
		const request = new AbortController();
		pending = request;
		status = 'loading';
		const timeout = setTimeout(() => request.abort(), 10000);
		try {
			const result = await lookup(network, address, request.signal);
			if (pending === request) status = result;
		} catch {
			if (pending === request) status = 'failed';
		} finally {
			clearTimeout(timeout);
			if (pending === request) pending = undefined;
		}
	}
</script>

<section class="history" aria-labelledby="lookup-title">
	<h2 id="lookup-title">{text.title}</h2>
	<p>{text.limit}</p>
	<label
		><input type="checkbox" id="historyConsent" disabled={!!pending} bind:checked={consent} />
		<span>{text.consent.split('@')[0]}<bdi>{provider}</bdi>{text.consent.split('@')[1]}</span
		></label
	>
	<button type="button" id="historyCheck" on:click={check} disabled={!consent || !!pending}
		>{text.action}</button
	>
	<p id="historyStatus" role="status" data-status={status}>{text[status]}</p>
</section>

<style>
	.history {
		border-block-start: 1px solid var(--bg-3);
		margin-top: 1.4rem;
		line-height: 1.55;
	}
	.history h2 {
		margin-top: 1rem;
	}
	label {
		display: flex;
		gap: 0.75rem;
		align-items: center;
		cursor: pointer;
		margin-block: 1rem;
		min-height: 44px;
	}
	.history input {
		width: 1.25rem;
		height: 1.25rem;
		min-height: 0;
		flex: none;
		margin: 0;
		accent-color: var(--link);
	}
	[role='status'] {
		margin-bottom: 0;
	}
</style>
