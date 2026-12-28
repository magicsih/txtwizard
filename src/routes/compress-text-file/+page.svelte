<script lang="ts">
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import FactTable from '$lib/components/FactTable.svelte';
	import FaqList from '$lib/components/FaqList.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { faqStructuredData, type Faq } from '$lib/utils/faq';
	import { compressFile, fileFormats, maxFile, type FileFormat } from '$lib/utils/file-compression';
	import { samples } from './samples';
	import '$lib/tools/tool.css';

	const description =
		'Compress a .txt, .csv, .log or .json file to ZIP or GZIP in your browser. See the size before and after, then download the smaller file. No upload.';
	const questions: Faq = [
		['Is my file uploaded?', 'No. The file is read and compressed in your browser.'],
		['How large can the file be?', 'Up to 50 MiB. Compress one file at a time.'],
		[
			'Does compression change my text?',
			'No. ZIP and GZIP are lossless. Unpacking returns exactly the same file.'
		]
	];
	const number = (value: number) => value.toLocaleString('en-US');
	const saved = (before: number, after: number) => Math.round((1 - after / before) * 100);

	let picker: HTMLInputElement;
	let file: File | undefined;
	let format: FileFormat = 'zip';
	let notice = '';
	let result: { url: string; name: string; before: number; after: number } | undefined;
	let stop: (() => void) | undefined;
	let version = 0;

	function reset() {
		version++;
		stop?.();
		stop = undefined;
		notice = '';
		if (result) URL.revokeObjectURL(result.url);
		result = undefined;
	}
	onDestroy(reset);
	function select() {
		reset();
		file = picker.files?.[0];
		if (file && file.size > maxFile) {
			notice = 'Choose a file up to 50 MiB.';
			file = undefined;
		}
	}
	function clear() {
		reset();
		file = undefined;
		picker.value = '';
	}
	function finish(outcome: string, message: string) {
		stop = undefined;
		notice = message;
		trackToolsUsageEvent('compress-text-file', 'compress', { format, outcome });
	}
	async function run() {
		if (!file) return;
		reset();
		const current = version;
		const source = file;
		const { suffix, type } = fileFormats[format];
		stop = () => {};
		try {
			const data = new Uint8Array(await source.arrayBuffer());
			if (current !== version) return;
			stop = compressFile(source.name, data, format, (error, output) => {
				if (current !== version) return;
				if (error) {
					finish('failure', 'This file could not be compressed. Try again.');
					return;
				}
				result = {
					url: URL.createObjectURL(new Blob([output as Uint8Array<ArrayBuffer>], { type })),
					name: source.name + suffix,
					before: source.size,
					after: output.length
				};
				finish('success', '');
			});
		} catch {
			if (current === version) finish('failure', 'This file could not be read. Choose it again.');
		}
	}
</script>

<SeoHead
	title="Compress Text File Online – TXT to ZIP or GZIP | TxtWizard"
	{description}
	path="/compress-text-file"
	structuredData={faqStructuredData(questions)}
/>

<main class="workspace">
	<h1>Compress a Text File Online</h1>
	<p>
		Open a .txt, .csv, .log, .json or other text file and save a smaller ZIP or GZIP copy. The file
		stays on your device.
	</p>
	<section class="paper">
		<label for="file">Choose or drop a text file</label>
		<input id="file" type="file" bind:this={picker} on:change={select} />
		<small>One file · up to 50 MiB</small>
		<label for="format">Save as</label>
		<select id="format" bind:value={format} on:change={reset}>
			{#each Object.entries(fileFormats) as [id, { label, suffix }] (id)}
				<option value={id}>{label} ({suffix})</option>
			{/each}
		</select>
		<div class="bar">
			<button on:click={clear}>Clear</button>
			<button class="push go" disabled={!file || !!stop} on:click={run}>Compress file</button>
		</div>
		<div role="status">
			{#if stop}<p>Compressing…</p>{/if}
			{#if notice}<p>{notice}</p>{/if}
			{#if result}
				<p>
					<strong>{number(result.before)} bytes → {number(result.after)} bytes</strong>
					{#if result.after < result.before}
						({saved(result.before, result.after)}% smaller)
					{:else}
						. This file did not get smaller. It is very short or already compressed.
					{/if}
				</p>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- local blob URL -->
				<a class="download" href={result.url} download={result.name}>Download {result.name}</a>
			{/if}
		</div>
	</section>

	<div class="description">
		<h3>How do I compress a .txt file?</h3>
		<ol>
			<li>Choose the file, or drop it on the file field.</li>
			<li>Pick ZIP or GZIP and select <b>Compress file</b>.</li>
			<li>Compare the two sizes and download the new file. Your original file is not changed.</li>
		</ol>
		<p>
			To compress text you can paste and get Base64 or Hex back, use
			<a href={resolve('/compression', {})}>text compression</a>.
		</p>

		<h3>Should I choose ZIP or GZIP?</h3>
		<p>
			Choose ZIP to send a file to someone. Windows and macOS open it without extra software, and it
			keeps the file name. Choose GZIP for logs and data files on servers, where many programs read
			<code>.gz</code> directly. Both use Deflate compression, so the sizes are almost the same.
		</p>

		<h3>How much smaller will my text file get?</h3>
		<p>
			It depends on how much the text repeats. Logs and tables repeat the same words on every line,
			so they shrink a lot. A very short file can grow, because each format adds its own header.
		</p>
		<FactTable
			caption="Sample files measured with GZIP, in bytes"
			head={['File', 'Before', 'After', 'Change']}
			rows={samples.map(({ name, before, after }) => [
				name,
				number(before),
				number(after),
				after < before ? `${saved(before, after)}% smaller` : `${-saved(before, after)}% larger`
			])}
		/>

		<h3>Can I make a file smaller and keep it as .txt?</h3>
		<p>
			Not with compression. A ZIP or GZIP file has to be unpacked before you can read it. To shrink
			the .txt file itself, remove text you do not need, or
			<a href={resolve('/tools/[slug]', { slug: 'clean-spacing' })}>clean up extra spaces</a>. If
			the file is mostly English and saved as UTF-16, saving it as UTF-8 cuts it to about half.
		</p>

		<h3>Why did my file not get smaller?</h3>
		<p>
			Files such as .docx, .xlsx, .pdf, .jpg and .zip usually contain compressed data already, so a
			second pass saves little or nothing. This tool works best on plain text.
		</p>

		<FaqList {questions} />
	</div>
</main>
<AdUnit placement="toolResult" />
<RelatedTools tool="compress-text-file" />

<style>
	.download {
		display: inline-block;
		overflow-wrap: anywhere;
	}
</style>
