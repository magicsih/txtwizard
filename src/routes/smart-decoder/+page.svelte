<script lang="ts">
	import { onDestroy } from 'svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { maxInput, type Mode, type Result } from '$lib/utils/decoder';

	const example = 'H4sIAAAAAAAAE6tWKi5JLCktVrJSys9W0lHKLEnNLVayijbUMYqtBQD5XnztHQAAAA==';
	const errors: Record<string, string> = {
		format: 'Check the encoding. For plain text without GZIP, choose Base64 or Hex.',
		damaged: 'The GZIP data is damaged or incomplete. Copy the entire string and try again.',
		binary: 'This data is not UTF-8 text. Try a text payload instead.',
		limit: 'Use up to 1 MiB of input and 8 MiB of uncompressed data.',
		timeout: 'Decoding took more than 5 seconds. Try a smaller input.',
		unsupported: 'This browser cannot start the decoder. Try a current browser.',
		cancelled: 'Decoding cancelled.'
	};
	let input = '',
		mode: Mode = 'auto',
		notice = '',
		pretty = false;
	let result: Result | undefined;
	let worker: Worker | undefined;
	let timer: ReturnType<typeof setTimeout>;
	$: output = (pretty ? result?.pretty : result?.text) ?? '';
	function stop() {
		worker?.terminate();
		worker = undefined;
		clearTimeout(timer);
	}
	onDestroy(stop);
	function reset() {
		stop();
		result = undefined;
		notice = '';
		pretty = false;
	}
	function finish(code: string, value?: Result) {
		stop();
		result = value;
		const status = value ? 'success' : Object.hasOwn(errors, code) ? code : 'damaged';
		notice = value ? '' : errors[status];
		trackToolsUsageEvent('smart-decoder', 'decode', {
			format: value?.format ?? mode,
			outcome: status,
			sample: input.replace(/\s/g, '') === example ? 1 : 0
		});
	}
	function run() {
		reset();
		if (input.length > maxInput) {
			finish('limit');
			return;
		}
		try {
			const task = new Worker(new URL('./decode.worker.ts', import.meta.url), { type: 'module' });
			worker = task;
			task.onmessage = ({ data }) => {
				if (worker === task) finish(data.error, data.result);
			};
			task.onerror = () => {
				if (worker === task) finish('unsupported');
			};
			timer = setTimeout(() => finish('timeout'), 5000);
			task.postMessage({ input, mode });
		} catch {
			finish('unsupported');
		}
	}
	async function copy() {
		const current = result;
		try {
			await navigator.clipboard.writeText(output);
			if (result === current) notice = 'Copied.';
		} catch {
			if (result === current) notice = 'Select the output and copy it manually.';
		}
	}
</script>

<SeoHead
	title="Base64 GZIP Decoder – Decode Hex & JSON | TxtWizard"
	description="Decode Base64 or Hex GZIP strings online, inspect UTF-8 text and format JSON in your browser. Includes a working example."
	path="/smart-decoder"
/>
<section>
	<h1>Smart Decoder</h1>
	<p>
		Decode Base64 or Hex into UTF-8 text in your browser. Auto detects GZIP only. ZIP and raw
		Deflate are not supported.
	</p>
	<div class="panel">
		<div class="row">
			<label for="payload">Encoded text</label>
			<button
				disabled={!!input}
				on:click={() => {
					reset();
					input = example;
					mode = 'auto';
				}}>Try example</button
			>
		</div>
		<textarea
			id="payload"
			rows="5"
			placeholder="Paste H4sI… or 1f8b… here"
			spellcheck="false"
			autocomplete="off"
			bind:value={input}
			on:input={reset}
		></textarea>
		<div class="row">
			<label for="format">Format</label>
			<select id="format" bind:value={mode} on:change={reset}>
				<option value="auto">Auto</option><option value="base64">Base64</option><option value="hex"
					>Hex</option
				>
			</select>
			<button
				class="push"
				on:click={() => {
					reset();
					input = '';
				}}>Clear</button
			>
			{#if worker}<button on:click={() => finish('cancelled')}>Cancel</button>
			{:else}<button class="primary" disabled={!input.trim()} on:click={run}>Decode</button>{/if}
		</div>
		<div role="status">
			{#if worker}Decoding…
			{:else if result}<strong
					>{result.format === 'hex' ? 'Hex' : 'Base64'} decoded{result.gzip
						? ' · GZIP unpacked'
						: ''}{result.pretty ? ' · JSON' : ''} · {result.text.length === 0
						? 'Empty text'
						: 'UTF-8'}</strong
				>{/if}
			{#if notice}<p>{notice}</p>{/if}
		</div>
		{#if result}
			<div class="row">
				{#if result.pretty}
					<button
						aria-pressed={!pretty}
						on:click={() => {
							pretty = false;
							notice = '';
						}}>Original text</button
					>
					<button
						aria-pressed={pretty}
						on:click={() => {
							pretty = true;
							notice = '';
						}}>Formatted JSON</button
					>
				{/if}
				<button class="push" disabled={!output} on:click={copy}>Copy</button>
			</div>
			<textarea aria-label="Decoded text" rows="7" readonly spellcheck="false" value={output}
			></textarea>
		{/if}
	</div>
	<h2>How to decode a Base64 GZIP string</h2>
	<p>
		Choose <b>Try example</b>, then <b>Decode</b>. The first four characters, <code>H4sI</code>,
		represent the bytes <code>1f 8b 08</code> at the start of a GZIP stream. The decoder checks the stream
		before displaying the original text.
	</p>
	<code>{'{"status":"ok","items":[1,2]}'}</code>
	<p>
		Use <b>Formatted JSON</b> to expand the list. Switch back to <b>Original text</b> to copy the exact
		spacing. Large or deeply nested documents may only show the original.
	</p>
	<h2>Why did Auto reject my string?</h2>
	<p>
		Base64 can hold uncompressed text too. For example, <code>SGVsbG8=</code> reads as <b>Hello</b>
		when you choose Base64. For Hex, try <code>48656c6c6f</code>. Remove any surrounding quotes or
		data URL prefix first.
	</p>
	<p>
		Processing stops at 1 MiB of input, 8 MiB of decoded data or 5 seconds. Avoid pasting
		credentials or private keys.
	</p>
	<AdUnit placement="toolResult" />
	<RelatedTools tool="smart-decoder" />
</section>

<style>
	section {
		max-width: 48rem;
		margin: 0 auto;
		overflow-wrap: anywhere;
	}
	h1 {
		margin-bottom: 0;
	}
	h2 {
		font-size: 1.2rem;
		margin-top: 2rem;
	}
	.panel {
		border: 1px solid var(--bg-3);
		padding: clamp(0.65rem, 3vw, 1.4rem);
		border-radius: 1rem;
		background: var(--surface-card);
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
	}
	.row:first-child {
		justify-content: space-between;
	}
	.push {
		margin-left: auto;
	}
	label,
	strong {
		font-weight: 650;
	}
	button,
	select,
	textarea {
		background: var(--bg-1);
		color: var(--fg-1);
		font: inherit;
		border: 1px solid var(--bg-3);
		border-radius: 0.5rem;
		min-height: 44px;
		padding: 0.5rem 0.75rem;
	}
	button {
		cursor: pointer;
		font-weight: 600;
	}
	button:disabled {
		opacity: 0.55;
		cursor: default;
	}
	button:hover:not(:disabled),
	[aria-pressed='true'] {
		border-color: var(--link);
		color: var(--link);
	}
	button.primary,
	button.primary:hover:not(:disabled) {
		background: var(--link);
		color: var(--button-text);
	}
	textarea {
		font-family: var(--font-mono);
		width: 100%;
		box-sizing: border-box;
		margin: 0.8rem 0;
		resize: vertical;
		display: block;
	}
	[role='status']:not(:empty) {
		margin: 1rem 0;
		color: var(--link);
	}
	code {
		font: 1em var(--font-mono);
		background: var(--surface-muted);
		color: var(--surface-muted-text);
	}
</style>
