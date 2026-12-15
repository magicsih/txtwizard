<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { images } from '$lib/tools/catalog';
	import { validateBatch } from '$lib/tools/image';
	import { rasterize, rasterFile } from '$lib/tools/image-input';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	type Item = {
		name: string;
		url?: string;
		text?: string;
		bytes?: number;
		before: number;
		preview?: boolean;
		width?: number;
		height?: number;
	};
	let items: Item[] = [],
		files: File[] = [],
		source = '',
		limit = 200,
		notice = '',
		busy = false;
	let task: Worker | undefined,
		timer: ReturnType<typeof setTimeout>,
		version = 0;
	let picker: HTMLInputElement;
	const accepts: Record<string, string> = {
		'heic-jpg': '.heic,.heif',
		'webp-png': 'image/webp',
		'png-jpg': 'image/png',
		'svg-png': 'image/svg+xml'
	};
	function stop() {
		version++;
		task?.terminate();
		task = undefined;
		clearTimeout(timer);
		busy = false;
	}
	function reset() {
		stop();
		notice = '';
		for (const item of items) if (item.url) URL.revokeObjectURL(item.url);
		items = [];
	}
	function clear() {
		reset();
		files = [];
		source = '';
		if (picker) picker.value = '';
	}
	$: if (data.id) {
		clear();
		limit = data.id === 'resize' ? 1200 : 200;
	}
	onDestroy(reset);
	function done(outcome: string, message: string) {
		stop();
		notice = message;
		trackToolsUsageEvent(data.id, 'convert', { outcome });
	}
	function select(list: FileList | null) {
		reset();
		files = Array.from(list ?? []);
		try {
			validateBatch(files);
		} catch {
			notice = 'Select 1–20 files totalling up to 50 MiB.';
			files = [];
		}
	}
	async function next(index: number, current: number) {
		const file = files[index];
		if (!file) {
			done('success', 'Ready to save.');
			return;
		}
		try {
			const id = data.id;
			notice = 'Processing ' + (index + 1) + ' of ' + files.length + '…';
			const bitmap = id === 'svg-png' ? await rasterize(file) : undefined;
			if (current !== version) {
				bitmap?.close();
				return;
			}
			const worker = new Worker(new URL('../../../lib/tools/image.worker.ts', import.meta.url), {
				type: 'module'
			});
			task = worker;
			worker.onerror = () => {
				if (version === current) done('error', 'Cannot process this file in your browser.');
			};
			worker.onmessage = ({ data: r }) => {
				if (version !== current) return;
				worker.terminate();
				if (r.error) {
					done('error', r.error);
					return;
				}
				const url = r.blob ? URL.createObjectURL(r.blob) : undefined;
				items = [
					...items,
					{
						name: r.name,
						url,
						text: r.text,
						bytes: r.blob?.size,
						before: file.size,
						width: r.width,
						height: r.height,
						preview: r.blob?.type.startsWith('image/')
					}
				];
				next(index + 1, current);
			};
			worker.postMessage({ id, files: [file], limit, bitmap }, bitmap ? [bitmap] : []);
		} catch {
			if (current === version)
				done(
					'error',
					'Check the file format. Use a simple SVG with no scripts or external references.'
				);
		}
	}
	function run() {
		reset();
		if (data.id === 'base64-image') {
			try {
				files = [rasterFile(source)];
			} catch {
				notice = 'Enter valid PNG, JPEG or WebP Base64.';
				return;
			}
		}
		if (!files.length) return;
		if (!Number.isInteger(limit) || limit <= 0) {
			notice = 'Use a positive whole number.';
			return;
		}
		busy = true;
		timer = setTimeout(
			() => done('timeout', 'Batch stopped after 30 seconds. Try fewer files.'),
			30000
		);
		next(0, version);
	}
	async function copy(text: string) {
		try {
			await navigator.clipboard.writeText(text);
			notice = 'Copied.';
		} catch {
			notice = 'Select and copy the text manually.';
		}
	}
</script>

<SeoHead
	title={data.title + ' Online | TxtWizard'}
	description={data.description}
	path={data.href}
/>
<main class="workspace">
	<a href={resolve('/', {})} class="kicker">TxtWizard / Images</a>
	<h1>{data.title}</h1>
	<p>{data.description}</p>
	<section class="paper">
		{#if data.id === 'base64-image'}
			<label for="source">Base64 or data URL</label><textarea
				id="source"
				rows="5"
				bind:value={source}
				on:input={reset}
				spellcheck="false"
			></textarea>
		{:else}
			<label for="files">Choose or drop images</label>
			<input
				id="files"
				type="file"
				bind:this={picker}
				on:change={() => select(picker.files)}
				multiple
				accept={accepts[data.id] ?? 'image/jpeg,image/png,image/webp'}
			/>
			<small>20 files · 50 MiB total · 24 megapixels per image · 30 seconds per batch</small>
		{/if}
		{#if data.id === 'compress' || data.id === 'resize'}
			<div class="bar">
				<label
					>{data.id === 'resize' ? 'Longest side (px)' : 'Target (KB)'}
					<input type="number" min="1" bind:value={limit} on:input={reset} /></label
				>
				{#if data.id === 'compress'}{#each [100, 200, 500] as size (size)}<button
							on:click={() => {
								reset();
								limit = size;
							}}>{size} KB</button
						>{/each}{/if}
			</div>
		{/if}
		<div class="bar">
			<button on:click={clear}>Clear</button>
			{#if busy}<button class="push" on:click={() => done('cancel', 'Cancelled.')}>Cancel</button>
			{:else}<button
					class="go push"
					disabled={data.id === 'base64-image' ? !source.trim() : !files.length}
					on:click={run}>Convert</button
				>{/if}
		</div>
		<div role="status">{notice}</div>
		{#each items as item, i (i)}
			<article>
				<strong>{item.name}</strong>
				{#if item.text}<textarea readonly aria-label="Base64 data" rows="3" value={item.text}
					></textarea><button on:click={() => copy(item.text ?? '')}>Copy</button>
				{:else if item.url}
					{#if item.preview}<img src={item.url} alt="Converted preview" loading="lazy" />{/if}
					<div class="bar">
						{item.before.toLocaleString('en-US')} → {item.bytes?.toLocaleString('en-US')} bytes
						{#if item.width}
							· {item.width} × {item.height} px{/if}
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- local blob download -->
						<a href={item.url} download={item.name} class="push">Download</a>
					</div>
				{/if}
			</article>
		{/each}
	</section>
	{#if data.id === 'compress'}
		<h2>How to reduce an image to 200 KB</h2>
		<p>
			Choose 200 KB and convert. The encoder compares actual JPEG sizes with 200,000 bytes. If even
			the lowest quality exceeds the limit, resize the long side first. Transparency becomes white.
		</p>
	{:else if data.id === 'svg-png'}
		<h2>Prepare a standalone SVG</h2>
		<p>
			Set width and height, convert styles to attributes, and keep paths, text and basic shapes.
			Embedded code, external resources and advanced effects are rejected.
		</p>
	{:else if data.id === 'heic-jpg'}
		<h2>Check your photo</h2>
		<p>
			Check orientation and colour before sharing. Only the primary frame is exported. The converter
			uses <a href="https://github.com/hoppergee/heic-to">heic-to 1.6.7 (LGPL-3.0, source)</a>.
		</p>
	{:else if data.id === 'image-base64'}
		<h2>Keep the prefix</h2>
		<p>
			Use a PNG, JPEG or WebP up to 4 MiB. Copy the full data URL for an image source, or use only
			the part after the comma for raw Base64. Remove private metadata first.
		</p>
	{:else}
		<h2>Before saving</h2>
		<p>
			Check the result against the original. Only still images are supported. Your source files stay
			unchanged on this device.
		</p>
	{/if}
	<AdUnit placement="toolResult" />
	<h2>More image tools</h2>
	<div class="bar">
		{#each images.filter((x) => x.id !== data.id) as x (x.id)}<a
				href={resolve('/images/[tool]', { tool: x.id })}>{x.title}</a
			>{/each}
	</div>
</main>

<style>
	#files {
		display: block;
		width: 100%;
		border: 2px dashed var(--link);
		margin: 0.7rem 0;
		padding: 2rem 0.75rem;
		background: var(--bg-2);
	}
	article {
		border-top: 1px solid var(--bg-3);
		padding-top: 1rem;
		margin-top: 1rem;
	}
	img {
		display: block;
		max-width: 100%;
		max-height: 12rem;
		margin: 0.7rem auto;
		object-fit: contain;
	}
</style>
