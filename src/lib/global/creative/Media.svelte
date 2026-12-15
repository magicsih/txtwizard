<script lang="ts">
	import { onDestroy } from 'svelte';
	import { ui } from '$lib/i18n/ui';
	import { validateBatch } from '$lib/tools/image';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { controls, options } from './controls';
	import type { Output } from './result';
	import Options from './Options.svelte';
	export let id: string;
	export let photos: boolean;
	const defaults = () => controls[id].fields.map((f) => f[1]);
	let values = defaults();
	let files: File[] = [];
	let picker: HTMLInputElement;
	let busy = false;
	let failure = '';
	let result: Output | undefined;
	let href = '';
	let task: Worker | undefined, reader: AbortController | undefined;
	let timer: ReturnType<typeof setTimeout>;
	let version = 0;
	function end() {
		version++;
		clearTimeout(timer);
		task?.terminate();
		task = undefined;
		reader?.abort();
		reader = undefined;
		busy = false;
	}
	function invalidate() {
		end();
		if (href) URL.revokeObjectURL(href);
		href = '';
		result = undefined;
		failure = '';
	}
	onDestroy(invalidate);
	function reset() {
		invalidate();
		files = [];
		picker.value = '';
		values = defaults();
	}
	function fail(message: string) {
		invalidate();
		failure = message;
		trackToolsUsageEvent(id, 'process', { outcome: 'failure' });
	}
	function pick() {
		invalidate();
		files = Array.from(picker.files ?? []);
		if (!files.length) return;
		try {
			validateBatch(files);
		} catch {
			fail('Choose up to 20 files totalling at most 50 MiB.');
			files = [];
		}
	}
	function done(output: Output) {
		end();
		result = output;
		href = URL.createObjectURL(output.blob);
		trackToolsUsageEvent(id, 'process', { outcome: 'success' });
	}
	async function process() {
		invalidate();
		const ticket = version;
		try {
			validateBatch(files);
			const args = options(id, values);
			busy = true;
			timer = setTimeout(() => fail('Stopped after 30 seconds. Try a smaller file.'), 30000);
			if (id === 'pdf-text' || id === 'pdf-picture') {
				const signal = (reader = new AbortController()).signal;
				const { readDocument } = await import('./reader');
				const output = await readDocument(id, files[0], args, signal);
				if (ticket === version) done(output);
			} else {
				task = photos
					? new Worker(new URL('./media.worker.ts', import.meta.url), { type: 'module' })
					: new Worker(new URL('./document.worker.ts', import.meta.url), { type: 'module' });
				task.onmessage = ({ data }) => {
					if (ticket === version) {
						if (data.result) done(data.result);
						else fail(data.error || $ui.error);
					}
				};
				task.onerror = () => {
					if (ticket === version) fail('Could not process the file. Try another browser or file.');
				};
				task.postMessage({ id, files, args });
			}
		} catch (e) {
			if (ticket === version)
				fail(e instanceof Error && e.message.length < 120 ? e.message : $ui.error);
		}
	}
	async function example() {
		reset();
		const ticket = version;
		busy = true;
		try {
			if (photos) {
				const samples = [];
				for (let i = 0; i < (id === 'photo-sheet' ? 4 : 1); i++) {
					const canvas = document.createElement('canvas');
					canvas.width = 480;
					canvas.height = 320;
					const ctx = canvas.getContext('2d');
					if (!ctx) throw Error();
					ctx.fillStyle = '#ffffff';
					ctx.fillRect(0, 0, 480, 320);
					ctx.fillStyle = ['#ffd389', '#d8acf8', '#f5c6b9', '#84d1c6'][i];
					ctx.fillRect(20, 20, 440, 280);
					ctx.fillStyle = '#fff6cd';
					ctx.beginPath();
					ctx.arc(310 - i * 30, 115, 60, 0, Math.PI * 2);
					ctx.fill();
					for (const [j, color] of ['#328d8f', '#15495c'].entries()) {
						ctx.fillStyle = color;
						ctx.beginPath();
						ctx.moveTo(20, 245);
						ctx.quadraticCurveTo(115, 65 + j * 200, 240, 185 + j * 55);
						ctx.lineTo(460, 245 - j * 60);
						ctx.lineTo(460, 300);
						ctx.lineTo(20, 300);
						ctx.fill();
					}
					const blob = await new Promise<Blob>((ok, reject) =>
						canvas.toBlob((b) => (b ? ok(b) : reject()))
					);
					samples.push(new File([blob], 'sample-' + (i + 1) + '.png', { type: 'image/png' }));
				}
				if (ticket === version) files = samples;
			} else {
				const bytes = await (await import('./document')).samplePdf();
				if (ticket === version)
					files = [new File([new Uint8Array(bytes)], 'example.pdf', { type: 'application/pdf' })];
			}
			if (ticket === version) {
				const selection = new DataTransfer();
				for (const file of files) selection.items.add(file);
				picker.files = selection.files;
				await process();
			}
		} catch {
			if (ticket === version) fail($ui.error);
		}
	}
</script>

<section class="paper media">
	<label class="file"
		>{$ui.choose}
		<input
			type="file"
			bind:this={picker}
			multiple={id === 'photo-sheet'}
			accept={photos ? 'image/jpeg,image/png,image/webp' : 'application/pdf'}
			on:change={pick}
			disabled={busy}
		/>
	</label>
	<small
		>{photos ? 'PNG, JPEG or WebP · 24 megapixels per image' : 'Unencrypted PDF · up to 100 pages'} ·
		50 MiB {id === 'photo-sheet' ? '· up to 20 files' : ''}</small
	>
	{#if files.length > 1}<p>{files.map((f) => f.name).join(', ')}</p>{/if}
	<Options {id} bind:values {invalidate} disabled={busy} />
	<div class="bar">
		<button class="go" disabled={busy || !files.length} on:click={process}>{$ui.run}</button>
		<button data-example disabled={busy} on:click={example}>{$ui.example}</button>
		<button class="push" on:click={reset}>{$ui.reset}</button>
	</div>
	{#if failure}<p role="alert">{failure}</p>{/if}
	{#if busy}<p role="status">Working…</p>{/if}
	{#if result}
		<div class="output">
			<div class="bar">
				<strong role="status"
					>{$ui.result} · {result.detail} · {Math.ceil(result.blob.size / 1024)} KB</strong
				>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- object URL for a user-generated local file -->
				<a class="push" {href} download={id + '.' + result.extension}
					>{$ui.download} {result.extension.toUpperCase()}</a
				>
			</div>
			{#if result.extension === 'png'}<img src={href} alt="Processed preview" />
			{:else if result.colors}<div class="bar">
					{#each result.colors as color (color)}<div>
							<span style:background-color={color}></span><code>{color}</code>
						</div>{/each}
				</div>
			{:else if result.preview}<pre>{result.preview}</pre>{/if}
		</div>
	{/if}
</section>
{#if !photos}<p>
		Work on a copy and inspect the result. Rewriting PDF files may affect signatures, annotations
		and forms. The output is unsuitable for redaction.
	</p>{/if}

<style>
	.media .file,
	.file input {
		display: block;
		width: 100%;
	}
	.file input {
		margin: 0.45rem 0;
		font-weight: normal;
	}
	small {
		display: block;
		margin-bottom: 1rem;
		color: var(--fg-2);
	}
	.media .bar {
		margin-top: 1.1rem;
	}
	.media [role='alert'] {
		color: var(--danger-text);
	}
	.output {
		border-top: 1px solid var(--bg-3);
	}
	.output img {
		display: block;
		margin: 1rem auto;
		max-width: 100%;
		max-height: 24rem;
		border-radius: 6px;
		background: #d3d5d8;
	}
	.output pre {
		overflow: auto;
		white-space: pre;
		max-height: 18rem;
		direction: ltr;
	}
	.output span {
		display: block;
		height: 48px;
		border-radius: 8px;
		margin-bottom: 4px;
		border: 1px solid var(--bg-3);
	}
	.output a {
		font-weight: 650;
	}
</style>
