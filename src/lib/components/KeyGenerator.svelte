<script lang="ts">
	import Related from '$lib/crypto/Related.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { keyCopy } from '$lib/i18n/keys';
	import { packs, type Language } from '$lib/i18n/ui';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import {
		deriveKeysFromNumericInput,
		generateRandomKeyPair,
		type DerivedKeys
	} from '$lib/utils/key-generation';

	export let lang: Language;
	$: copy = keyCopy[lang];
	let numeric = '';
	let keys: DerivedKeys | undefined;
	let error: 'invalid' | 'unavailable' | undefined;

	function clearResult() {
		keys = undefined;
		error = undefined;
	}

	function generate() {
		clearResult();
		numeric = '';
		try {
			keys = generateRandomKeyPair();
			numeric = keys.privateKeyNumeric;
		} catch {
			error = 'unavailable';
		}
		trackToolsUsageEvent('key-generation', 'generate', {
			source: 'random',
			succeeded: keys ? 1 : 0
		});
	}

	function derive() {
		if (keys?.privateKeyNumeric === numeric) return;
		clearResult();
		try {
			if (!/^[0-9]{1,78}$/.test(numeric)) throw Error();
			keys = deriveKeysFromNumericInput(numeric);
			numeric = keys.privateKeyNumeric;
		} catch {
			error = 'invalid';
		}
		trackToolsUsageEvent('key-generation', 'derive', {
			source: 'numeric_input',
			succeeded: keys ? 1 : 0
		});
	}
</script>

<main {lang}>
	<h1>{copy.title}</h1>
	<p class="safety">{copy.safety}</p>
	<div class="container">
		<button type="button" id="generateKeys" on:click={generate}>{copy.generate}</button>
		<div>
			<label for="privateKeyNumeric">{copy.numeric}</label>
			<input
				type="text"
				inputmode="numeric"
				id="privateKeyNumeric"
				autocomplete="off"
				dir="ltr"
				spellcheck="false"
				aria-describedby={error === 'invalid' ? 'keyError keyRange' : 'keyRange'}
				aria-invalid={error === 'invalid'}
				bind:value={numeric}
				on:input={clearResult}
				on:change={derive}
				on:keydown={(event) => {
					if (event.key === 'Enter' && !event.isComposing) {
						event.preventDefault();
						derive();
					}
				}}
			/>
			{#if error}<p id="keyError" role="alert">{copy[error]}</p>{/if}
			<small dir="ltr" id="keyRange"
				>1 ≤ n &lt; 115792089237316195423570985008687907852837564279074904382605163141518161494337</small
			>
		</div>
		<div>
			<label for="btcAddress"><bdi>Bitcoin</bdi> {copy.address}</label>
			<input
				type="text"
				id="btcAddress"
				dir="ltr"
				value={keys?.btcAddress ?? ''}
				autocomplete="off"
				readonly
			/>
			<label for="btcPrivateKey"><bdi>Bitcoin</bdi> {copy.privateKey} <bdi>(WIF)</bdi></label>
			<input
				type="text"
				id="btcPrivateKey"
				dir="ltr"
				value={keys?.btcPrivateKey ?? ''}
				autocomplete="off"
				readonly
			/>
		</div>
		<div>
			<label for="ethAddress"><bdi>Ethereum</bdi> {copy.address}</label>
			<input
				type="text"
				id="ethAddress"
				dir="ltr"
				value={keys?.address ?? ''}
				autocomplete="off"
				readonly
			/>
			<label for="ethPrivateKey"><bdi>Ethereum</bdi> {copy.privateKey} <bdi>(HEX)</bdi></label>
			<input
				type="text"
				id="ethPrivateKey"
				dir="ltr"
				value={keys?.privateKey ?? ''}
				autocomplete="off"
				readonly
			/>
		</div>
		<details>
			<summary>{copy.publicKey} <bdi>(BTC, ETH)</bdi></summary>
			<label for="btcPublicKey"><bdi>Bitcoin</bdi> {copy.publicKey}</label>
			<input
				type="text"
				id="btcPublicKey"
				dir="ltr"
				value={keys?.btcPublicKey ?? ''}
				autocomplete="off"
				readonly
			/>
			<label for="ethPublicKey"><bdi>Ethereum</bdi> {copy.publicKey}</label>
			<input
				type="text"
				id="ethPublicKey"
				dir="ltr"
				value={keys?.publicKey ?? ''}
				autocomplete="off"
				readonly
			/>
		</details>
	</div>
	<h2>{packs[lang].guide}</h2>
	<p>{copy.usage}</p>
	<Related {lang} tools={['bitcoin-address', 'ethereum-address', 'quantum-risk']} />
</main>
<AdUnit placement="toolResult" label={copy.ad} />

<style>
	main {
		max-width: 58rem;
		margin: auto;
		overflow-wrap: anywhere;
	}
	h1 {
		font-size: clamp(1.65rem, 4vw, 2.25rem);
		line-height: 1.2;
	}
	.safety {
		color: var(--warning-text);
		font-weight: 600;
	}
	.container {
		margin: 1.25rem auto;
		padding: clamp(0.8rem, 3vw, 1.25rem);
		border: 1px solid var(--bg-3);
		border-radius: 8px;
		background-color: var(--bg-2);
		color: var(--fg-1);
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
	}
	label,
	small {
		display: block;
	}
	label,
	summary {
		font-weight: bold;
	}
	summary {
		cursor: pointer;
	}
	input,
	button {
		width: 100%;
		box-sizing: border-box;
		padding: 10px;
		border-radius: 4px;
		border: 1px solid var(--bg-3);
		font-size: 1rem;
	}
	input {
		background: var(--bg-1);
		color: var(--fg-1);
		font-family: var(--font-mono);
		margin: 0.4rem 0;
	}
	input[readonly] {
		background: var(--surface-card);
		color: var(--surface-card-text);
	}
	button {
		font-weight: 600;
		cursor: pointer;
	}
	[role='alert'] {
		color: var(--danger-text);
		font-weight: bold;
		margin: 0.2rem 0;
	}
</style>
