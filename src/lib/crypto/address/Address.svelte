<script lang="ts">
	import { packs, type Language } from '$lib/i18n/ui';
	import { inspect, examples } from './inspect';
	import { messages } from './messages';

	export let slug: string;
	export let lang: Language;
	let input = '';
	let result: ReturnType<typeof inspect> | undefined;
	let invalid = false;
	$: ui = packs[lang];
	$: text = messages[lang];
	$: point = slug === 'public-key-to-address';
	$: historyTool = slug === 'quantum-risk' || slug === 'public-key-exposure';
	$: eth = slug === 'ethereum-address' || slug === 'ethereum-checksum';
	$: example = point
		? examples.point
		: slug === 'ethereum-checksum'
			? examples.eth.toLowerCase()
			: eth
				? examples.eth
				: examples.btc;
	$: formats = point
		? 'secp256k1 · SEC1 (02…, 03…, 04…)'
		: historyTool
			? 'Bitcoin (1…, 3…, bc1…) / Ethereum (0x…)'
			: eth
				? 'Ethereum · 0x + 40 HEX'
				: 'Bitcoin (1…, 3…, bc1…)';
	$: action = point || slug === 'ethereum-checksum' ? ui.run : ui.check;
	function reset(value: string) {
		input = value;
		result = undefined;
		invalid = false;
	}
	// Keep consent and prior results scoped to the exact tool and edition.
	$: if (slug && lang) reset('');
	function submit() {
		invalid = false;
		try {
			result = inspect(slug, input);
		} catch {
			result = undefined;
			invalid = true;
			input = '';
		}
	}
</script>

<div class="paper">
	<label for="cryptoAddressInput">{point ? text.point : text.address}</label>
	<div class="format" dir="ltr" id="cryptoFormat">{formats}</div>
	<input
		id="cryptoAddressInput"
		type="text"
		value={input}
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		dir="ltr"
		aria-describedby="cryptoFormat cryptoPrivacy"
		aria-invalid={invalid}
		on:input={(event) => reset(event.currentTarget.value)}
		on:keydown={(event) => {
			if (event.key === 'Enter' && !event.isComposing) submit();
		}}
	/>
	<p id="cryptoPrivacy">{text.warning}</p>
	<div class="bar">
		<button type="button" id="cryptoAddressCheck" class="go" on:click={submit}>{action}</button>
		<button type="button" id="cryptoAddressExample" on:click={() => reset(example)}
			>{ui.example}</button
		>
		<button type="button" on:click={() => reset('')}>{ui.clear}</button>
	</div>
	{#if invalid}
		<p id="cryptoAddressError" role="alert">{point ? text.badKey : text.bad}</p>
	{/if}
	{#if result}
		<section id="cryptoAddressResult" aria-live="polite">
			<h2>{ui.result}</h2>
			{#if 'btc' in result}
				<strong>Bitcoin · P2PKH</strong>
				<pre dir="ltr">{result.btc}</pre>
				<strong>Ethereum · EIP-55</strong>
				<pre dir="ltr">{result.eth}</pre>
			{:else}
				{#if result.network === 'btc'}
					<strong dir="ltr">Bitcoin · {result.kind} · {result.encoding}</strong>
					<p>{text.valid}</p>
					{#if slug === 'bitcoin-address-type'}
						<strong dir="ltr">scriptPubKey</strong>
						<pre dir="ltr">{result.script}</pre>
						<p>{text[result.exposure]}</p>
					{:else}
						<pre dir="ltr">{result.address}</pre>
					{/if}
				{:else}
					<strong dir="ltr">Ethereum · EIP-55</strong>
					{#if slug === 'ethereum-address'}<p>{text.account}</p>{/if}
					<p>{text[result.proof]}</p>
					<pre dir="ltr">{result.address}</pre>
				{/if}
				{#if historyTool}
					<p>{text[result.exposure]}</p>
					{#if slug === 'quantum-risk'}<p>{text.threat}</p>{/if}
					<p>{text.quantum}</p>
				{/if}
			{/if}
		</section>
	{/if}
</div>
{#if historyTool && result && 'network' in result}
	{#key result}
		<slot network={result.network} address={result.address} />
	{/key}
{/if}
<h2>{ui.guide}</h2>
{#if point}
	<p>{text.pointGuide}</p>
{:else}
	{#if !eth}<p>{text.btcGuide}</p>{/if}
	{#if eth || historyTool}<p>{text.ethGuide}</p>{/if}
{/if}
<p>{text.limits}</p>
<div class="bar">
	<strong>{text.sources}</strong>
	{#if !eth}
		<a href="https://developer.bitcoin.org/devguide/transactions.html" rel="noreferrer">Bitcoin</a>
		<a href="https://bips.dev/350/" rel="noreferrer">BIP 350</a>
		<a href="https://bips.dev/341/" rel="noreferrer">BIP 341</a>
	{/if}
	{#if eth || point || historyTool}
		<a href="https://ethereum.org/en/developers/docs/accounts/" rel="noreferrer">Ethereum</a>
		<a href="https://eips.ethereum.org/EIPS/eip-55" rel="noreferrer">EIP-55</a>
	{/if}
	{#if historyTool}
		<a href="https://ethereum.org/en/roadmap/future-proofing/#quantum-resistance" rel="noreferrer"
			>Ethereum.org</a
		>
	{/if}
</div>

<style>
	input {
		width: 100%;
		font-family: var(--font-mono);
		font-size: 1rem;
	}
	.format {
		margin: 0.35rem 0;
		color: var(--fg-2);
		font-size: 0.93rem;
	}
	[role='alert'] {
		color: var(--danger-text);
	}
	pre {
		overflow-wrap: anywhere;
		user-select: all;
	}
</style>
