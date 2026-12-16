<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { localePath } from '$lib/tools/language';
	import { aes } from '$lib/i18n/aes';
	import { packs, type Language } from '$lib/i18n/ui';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import {
		AES_ALGORITHM_CONFIG,
		convertEncoding,
		decryptText,
		encryptText,
		generateRandomBytes,
		getByteLength,
		importAesKey,
		type AesAlgorithm,
		type BinaryEncoding
	} from '$lib/utils/crypto';
	import '$lib/tools/tool.css';
	import { validBinary } from './format';

	export let code: Language;
	export let decrypt = false;
	export let structuredData: Record<string, unknown> | null = null;

	$: words = aes[code];
	$: path = decrypt ? ('/decryption' as const) : ('/encryption' as const);
	$: heading = decrypt ? words.decryptTitle : words.encryptTitle;
	$: description = decrypt ? words.decryptDescription : words.encryptDescription;
	$: peer = localePath(code, decrypt ? '/encryption' : '/decryption') as Pathname;

	let algorithm: AesAlgorithm = 'AES-GCM';
	let encoding: BinaryEncoding = 'base64';
	let key = '',
		iv = '',
		input = '',
		output = '',
		message = '';
	let busy = false;

	function invalidate() {
		output = '';
		message = '';
	}
	function changeEncoding(select: HTMLSelectElement) {
		const next = select.value as BinaryEncoding;
		const encoded = decrypt ? input : output;
		if ([key, iv, encoded].some((value) => value && !validBinary(value, encoding))) {
			select.value = encoding;
			message = words.formatError;
			return;
		}
		const convert = (value: string) => convertEncoding(value, encoding, next);
		key = convert(key);
		iv = convert(iv);
		if (decrypt) input = convert(input);
		else output = convert(output);
		encoding = next;
		message = '';
	}
	function generate(target: 'key' | 'iv', size: number) {
		invalidate();
		try {
			const value = generateRandomBytes(size).toString(encoding);
			if (target === 'key') key = value;
			else iv = value;
		} catch {
			message = words.error;
		}
	}
	async function run() {
		if (busy) return;
		invalidate();
		busy = true;
		try {
			if (
				!input ||
				!validBinary(key, encoding) ||
				!validBinary(iv, encoding) ||
				(decrypt && !validBinary(input, encoding))
			) {
				message = words.error;
				return;
			}
			const imported = await importAesKey(key, algorithm, encoding);
			const args = { key: imported, algorithm, encoding, iv };
			output = decrypt
				? await decryptText({ ...args, encryptedText: input })
				: await encryptText({ ...args, plainText: input });
		} catch {
			message = words.error;
		} finally {
			busy = false;
			trackToolsUsageEvent(decrypt ? 'decryption' : 'encryption', decrypt ? 'decrypt' : 'encrypt', {
				algorithm,
				encoding,
				outcome: message ? 'failure' : 'success',
				key_length: key.length,
				iv_length: iv.length,
				encrypted_text_length: (decrypt ? input : output).length,
				...(decrypt
					? { decrypted_text_length: output.length }
					: { plain_text_length: input.length }),
				non_empty: input ? 1 : 0
			});
		}
	}
	function size(value: string) {
		const bytes = getByteLength(value, encoding);
		return (bytes * 8).toLocaleString(code) + ' bit · ' + bytes.toLocaleString(code) + ' B';
	}
</script>

<SeoHead
	title={heading + ' – AES-GCM, AES-CBC | TxtWizard'}
	{description}
	path={localePath(code, path)}
	{structuredData}
/>
<ToolLanguages {code} {path} />
<main class="workspace aes" lang={code}>
	<h1>{heading}</h1>
	<p>{description}</p>
	<div class="paper">
		<div class="settings">
			<label for="encoding"
				>{words.encoding}
				<select
					id="encoding"
					value={encoding}
					disabled={busy}
					on:change={(e) => changeEncoding(e.currentTarget)}
				>
					<option value="base64">Base64</option>
					<option value="hex">Hex</option>
				</select>
			</label>
			<label for="algorithm"
				>{words.mode}
				<select id="algorithm" disabled={busy} bind:value={algorithm} on:change={invalidate}>
					<option value="AES-GCM">AES/GCM</option>
					<option value="AES-CBC">AES/CBC</option>
				</select>
			</label>
		</div>
		<label for="key"
			>{words.key} ({encoding})
			<input
				id="key"
				disabled={busy}
				dir="ltr"
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				bind:value={key}
				on:input={invalidate}
			/>
		</label>
		<div class="bar">
			{#if !decrypt}
				{#each AES_ALGORITHM_CONFIG[algorithm].keySizes as bytes (bytes)}
					<button data-aes-key={bytes * 8} disabled={busy} on:click={() => generate('key', bytes)}
						>{words.generate} ({bytes * 8}-bit {words.key})</button
					>
				{/each}
			{/if}
			<small>{size(key)}</small>
		</div>
		<label for="iv"
			>{words.iv} ({encoding})
			<input
				id="iv"
				dir="ltr"
				disabled={busy}
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				bind:value={iv}
				on:input={invalidate}
			/>
		</label>
		<div class="bar">
			{#if !decrypt}
				<button
					data-aes-iv
					disabled={busy}
					on:click={() => generate('iv', AES_ALGORITHM_CONFIG[algorithm].ivSize)}
					>{words.generate} (IV)</button
				>
			{/if}
			<small>{size(iv)}</small>
		</div>
		<label for={decrypt ? 'encryptedtext' : 'plaintext'}
			>{decrypt ? words.cipher : words.plain} ({decrypt ? encoding : 'UTF-8'})
			<textarea
				id={decrypt ? 'encryptedtext' : 'plaintext'}
				disabled={busy}
				dir={decrypt ? 'ltr' : 'auto'}
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				rows="4"
				bind:value={input}
				on:input={invalidate}
			></textarea>
		</label>
		<small>{getByteLength(input, decrypt ? encoding : 'utf-8').toLocaleString(code)} B</small>
		<div class="bar">
			<button class="go" data-aes-run disabled={busy} on:click={run}
				>{decrypt ? words.decrypt : words.encrypt}</button
			>
		</div>
		{#if message}<p role="alert">{message}</p>{/if}
		<label for={decrypt ? 'decryptedtext' : 'encryptedtext'}
			>{decrypt ? words.result : words.cipher} ({decrypt ? 'UTF-8' : encoding})
			<textarea
				id={decrypt ? 'decryptedtext' : 'encryptedtext'}
				dir={decrypt ? 'auto' : 'ltr'}
				spellcheck="false"
				rows="4"
				readonly
				value={output}
			></textarea>
		</label>
		<small>{getByteLength(output, decrypt ? 'utf-8' : encoding).toLocaleString(code)} B</small>
	</div>
	<a data-aes-pair href={resolve(peer, {})}>{decrypt ? words.encryptTitle : words.decryptTitle}</a>
	<AdUnit placement="toolResult" label={words.advertisement} />
	<h2>{packs[code].guide}</h2>
	<p>{decrypt ? words.decryptGuide : words.encryptGuide}</p>
	<p>{decrypt ? words.decryptWarning : words.encryptWarning}</p>
</main>

<style>
	.settings {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: 0 1rem;
	}
	.aes label {
		display: block;
		margin-top: 1rem;
	}
	.aes :is(input, select, textarea) {
		display: block;
		margin-top: 0.35rem;
		width: 100%;
		font-weight: 400;
	}
	.aes small {
		color: var(--fg-2);
	}
	.aes [role='alert'] {
		color: var(--danger-text);
	}
	.aes ~ :global(.sticky-footer) {
		position: static;
	}
</style>
