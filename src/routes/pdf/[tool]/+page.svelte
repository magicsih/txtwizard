<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { pdfTools } from '$lib/tools/catalog';
	import { validateBatch } from '$lib/tools/image';
	import type { PageRef } from '$lib/tools/pdf';
	import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	type Card = PageRef & { preview: string };
	let files: File[] = [],
		pages: Card[] = [],
		notice = '',
		busy = false,
		selection = '',
		url = '',
		split = false;
	let task: Worker | undefined, timer: ReturnType<typeof setTimeout>, picker: HTMLInputElement;
	function revoke() {
		if (url) URL.revokeObjectURL(url);
		url = '';
	}
	function clear() {
		task?.terminate();
		task = undefined;
		clearTimeout(timer);
		revoke();
		pages = [];
		files = [];
		selection = '';
		split = false;
		notice = '';
		busy = false;
		if (picker) picker.value = '';
	}
	$: if (data.id) clear();
	onDestroy(clear);
	function fail(message: string) {
		clear();
		notice = message;
		trackToolsUsageEvent(data.id, 'pdf', { outcome: 'failure' });
	}
	function start() {
		busy = true;
		timer = setTimeout(() => fail('Stopped after 30 seconds. Try fewer pages.'), 30000);
	}
	function finish(message: string) {
		clearTimeout(timer);
		busy = false;
		notice = message;
	}
	async function preview(bytes: Uint8Array, doc: number, current: Worker) {
		const pdf = await import('pdfjs-dist');
		pdf.GlobalWorkerOptions.workerSrc = pdfWorker;
		const loading = pdf.getDocument({ data: bytes, stopAtErrors: true, maxImageSize: 24000000 });
		loading.onPassword = () => {
			loading.destroy();
			if (current === task) fail('Encrypted files are not supported.');
		};
		try {
			const source = await loading.promise;
			for (let i = 1; i <= source.numPages && task === current; i++) {
				const page = await source.getPage(i);
				const { width, height } = page.getViewport({ scale: 1 });
				const viewport = page.getViewport({ scale: 180 / Math.max(width, height) });
				const canvas = document.createElement('canvas');
				canvas.width = Math.ceil(viewport.width);
				canvas.height = Math.ceil(viewport.height);
				await page.render({ canvas, viewport }).promise;
				if (task === current)
					pages = [...pages, { doc, index: i - 1, angle: 0, preview: canvas.toDataURL() }];
				page.cleanup();
			}
		} finally {
			await loading.destroy();
		}
	}
	function open(list: File[]) {
		clear();
		try {
			validateBatch(list);
		} catch {
			notice = 'Choose 1–20 files totalling at most 50 MiB.';
			return;
		}
		files = list;
		start();
		notice = 'Preparing previews…';
		const worker = new Worker(new URL('../../../lib/tools/pdf.worker.ts', import.meta.url), {
			type: 'module'
		});
		task = worker;
		const reject = () => {
			if (worker === task)
				fail('Cannot process this document. Check the file type, encryption and page count.');
		};
		worker.onerror = reject;
		let chain = Promise.resolve(),
			index = 0;
		worker.onmessage = ({ data: msg }) => {
			if (worker !== task) return;
			if (msg.error) {
				reject();
				return;
			}
			if (msg.result) {
				url = URL.createObjectURL(
					new Blob([msg.result], { type: split ? 'application/zip' : 'application/pdf' })
				);
				finish('Ready to download.');
				trackToolsUsageEvent(data.id, 'pdf', { outcome: 'success' });
				return;
			}
			if (msg.bytes) {
				const doc = index++;
				chain = chain
					.then(() => (worker === task ? preview(msg.bytes, doc, worker) : undefined))
					.catch(reject);
			} else if (msg.ready) {
				chain.then(() => {
					if (task === worker) {
						selection = '1-' + pages.length;
						finish('Check the preview before exporting.');
					}
				});
			}
		};
		worker.postMessage({ files, images: data.id === 'images' });
	}
	function move(i: number, j: number) {
		revoke();
		[pages[i], pages[j]] = [pages[j], pages[i]];
	}
	async function save() {
		revoke();
		try {
			const selected =
				data.id === 'split'
					? (await import('$lib/tools/pdf')).range(selection, pages.length).map((i) => pages[i])
					: pages;
			if (!task || !selected.length) return;
			start();
			notice = 'Saving…';
			task.postMessage({
				pages: selected.map(({ doc, index, angle }) => ({ doc, index, angle })),
				split
			});
		} catch {
			notice = 'Enter unique page numbers such as 1,3-5 within the document.';
		}
	}
</script>

<SeoHead
	title={data.title + ' Online | TxtWizard'}
	description={data.description}
	path={data.href}
/>
<main class="workspace">
	<a href={resolve('/', {})} class="kicker">TxtWizard / PDF</a>
	<h1>{data.title}</h1>
	<p>{data.description}</p>
	<section class="paper">
		<label for="files">{data.id === 'images' ? 'Choose images' : 'Choose PDFs'}</label>
		<input
			id="files"
			type="file"
			bind:this={picker}
			on:change={() => open(Array.from(picker.files ?? []))}
			multiple
			accept={data.id === 'images' ? 'image/jpeg,image/png' : 'application/pdf'}
		/>
		<small>20 files · 50 MiB total · 200 pages · No encrypted files</small>
		<div class="bar">
			<button on:click={clear}>{busy ? 'Cancel' : 'Clear'}</button><span role="status"
				>{notice}</span
			>
		</div>
		{#if pages.length && !busy}
			<div class="pages">
				{#each pages as card, i (card.preview + '-' + card.doc + '-' + card.index)}
					<article>
						<img
							src={card.preview}
							alt={'Source page ' + (card.index + 1)}
							style:transform={'rotate(' + card.angle + 'deg)'}
						/>
						<p>{i + 1}. {files[card.doc].name} · p. {card.index + 1}</p>
						<div class="bar">
							<button
								disabled={i === 0}
								aria-label={'Move page ' + (i + 1) + ' earlier'}
								on:click={() => move(i, i - 1)}>←</button
							>
							<button
								disabled={i === pages.length - 1}
								aria-label={'Move page ' + (i + 1) + ' later'}
								on:click={() => move(i, i + 1)}>→</button
							>
							<button
								on:click={() => {
									revoke();
									card.angle = (card.angle + 90) % 360;
								}}>Rotate</button
							>
						</div>
					</article>
				{/each}
			</div>
			{#if data.id === 'split'}<label
					>Preview positions <input type="text" bind:value={selection} on:input={revoke} /></label
				>
				<label
					><input type="checkbox" bind:checked={split} on:change={revoke} /> One PDF per page (ZIP)</label
				>{/if}
			<div class="bar">
				<button class="go" on:click={save}>Export</button>
				{#if url}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- locally created object URL -->
					<a href={url} download={split ? 'pages.zip' : 'pages.pdf'}>Download</a>
				{/if}
			</div>
		{/if}
	</section>
	<h2>Check page order</h2>
	<p>
		Use the arrows to move pages. The first number is the output position. The number beside the
		file name is the original page. {data.id === 'split'
			? 'Enter positions like 3,1-2 to select the third page before the first two.'
			: ''}
	</p>
	<p>
		Each operation is limited to 30 seconds. Work on a copy. Forms, bookmarks, signatures and
		interactive content may not survive export. This tool does not sanitize PDFs.
	</p>
	<AdUnit placement="toolResult" />
	<div class="bar">
		{#each pdfTools.filter((x) => x.id !== data.id) as x (x.id)}<a
				href={resolve('/pdf/[tool]', { tool: x.id })}>{x.title}</a
			>{/each}
	</div>
</main>

<style>
	#files {
		display: block;
		width: 100%;
		margin: 0.75rem 0;
	}
	.pages {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: 0.8rem;
	}
	article {
		border: 1px solid var(--bg-3);
		padding: 0.75rem;
		border-radius: 0.7rem;
	}
	img {
		display: block;
		width: 160px;
		height: 160px;
		max-width: 100%;
		object-fit: contain;
		margin: auto;
	}
</style>
