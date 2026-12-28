<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';

	import { position } from '$lib/tools/placement';
	let phase: ReturnType<typeof position> | undefined;
	onMount(() => {
		phase = position(Date.now());
		trackToolsUsageEvent('compression', 'placement_view', { experiment: phase });
	});

	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import { t } from 'svelte-i18n';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import {
		COMPRESSION_ALGORITHMS,
		compressText,
		getCompressionLabel,
		type CompressionAlgorithm
	} from '$lib/utils/compression';
	import FactTable from '$lib/components/FactTable.svelte';
	import FaqList from '$lib/components/FaqList.svelte';
	import { faqStructuredData, type Faq } from '$lib/utils/faq';
	import { jsonSampleSource, measurements } from './measurements';

	const [hello, json] = measurements;
	const jsonSaved = Math.round((1 - json.gzip / json.original) * 100);

	let targetPlainText = '';
	let outHashText = '';
	let outHexText = '';
	let selectedAlgorithm: CompressionAlgorithm = 'gzip';
	let metrics = {
		compressionRatio: 0,
		originalSize: 0,
		outputSize: 0
	};

	const algorithms = COMPRESSION_ALGORITHMS;

	function doCompress() {
		try {
			const result = compressText(targetPlainText, selectedAlgorithm);
			outHashText = result.base64;
			outHexText = result.hex;
			metrics = result.metrics;

			trackToolsUsageEvent('compression', 'compress', {
				outcome: 'success',
				experiment: phase,
				algorithm: selectedAlgorithm,
				original_size: metrics.originalSize,
				output_size: metrics.outputSize,
				compression_ratio: metrics.compressionRatio,
				input_text_length: targetPlainText.length,
				non_empty: targetPlainText.length > 0 ? 1 : 0
			});
		} catch {
			outHashText = outHexText = '';
			metrics = { compressionRatio: 0, originalSize: 0, outputSize: 0 };
			trackToolsUsageEvent('compression', 'compress', {
				algorithm: selectedAlgorithm,
				outcome: 'failure',
				experiment: phase
			});
		}
	}

	const pageTitle = 'Compress Text Online with GZIP, Deflate or ZIP | TxtWizard';
	const pageDescription =
		'Compress text with GZIP, Deflate or ZIP in your browser. Compare byte counts and compression ratios, then copy the compressed data as Base64 or hex.';
	const questions: Faq = [
		[
			'Does this tool upload my text?',
			'No. Compression runs in your browser, so the input stays on your device.'
		],
		[
			'What is the difference between ZIP and ZIP (Max Compression)?',
			'Both create ZIP output, but the max mode uses stronger compression settings and may be slower.'
		],
		[
			'Why are both Base64 and Hex shown?',
			'They make binary compressed output easier to inspect, copy, and reuse in other tools.'
		]
	];
</script>

<SeoHead
	title={pageTitle}
	description={pageDescription}
	path="/compression"
	structuredData={faqStructuredData(questions)}
/>

<h1>Compress Text Online with GZIP, Deflate or ZIP</h1>

<div class="container">
	<div class="form-group">
		<label for="algorithm">Select Compression Algorithm</label>
		<select id="algorithm" bind:value={selectedAlgorithm}>
			{#each algorithms as algorithm (algorithm)}
				<option value={algorithm}>{getCompressionLabel(algorithm)}</option>
			{/each}
		</select>
	</div>

	<div class="form-group">
		<label for="plainText">Enter Plain Text (UTF-8)</label>
		<textarea
			id="plainText"
			bind:value={targetPlainText}
			rows="4"
			placeholder="Enter your text here"
		></textarea>
		<span class="metrics">
			Size: {metrics.originalSize} bytes &gt; {metrics.outputSize} bytes, Compression Ratio: {metrics.compressionRatio}%
		</span>
		<button on:click={doCompress}>{$t('compress-button')}</button>
	</div>

	<div class="form-group">
		<label for="hashBase64">Compressed Result (Base64)</label>
		<textarea id="hashBase64" bind:value={outHashText} rows="4" readonly></textarea>
	</div>

	<div class="form-group">
		<label for="hashHex">Compressed Result (Hex)</label>
		<textarea id="hashHex" bind:value={outHexText} rows="4" readonly></textarea>
	</div>
</div>

{#if phase && phase !== 'below-guide'}<AdUnit placement="toolResult" />{/if}

<AffiliateBox
	heading="Working with large files or backups?"
	intro="This tool compresses text right in your browser. When you're moving or storing bigger data, faster storage and a solid grasp of compression help:"
	items={[
		{
			label: 'Portable SSD drives',
			url: amazonSearch('portable SSD external drive'),
			note: 'fast external storage'
		},
		{
			label: 'Data compression & algorithms books',
			url: amazonSearch('data compression algorithms book'),
			note: 'go deeper'
		}
	]}
/>

<RelatedTools tool="compression" heading="Next steps with your compressed output" />

<div class="description">
	<h3>GZIP, Brotli or Deflate?</h3>
	<p>
		Try compressing the same short sentence twice, first as GZIP and then as Deflate. GZIP wraps a
		Deflate stream with a header and a trailer. That overhead can make a tiny message larger. Select
		GZIP for the <a href={resolve('/smart-decoder', {})}>Smart Decoder</a> round trip.
	</p>
	<p>
		Brotli is a separate compression format often used for web assets. It is not a GZIP stream. For
		an HTTP response, check the Content-Encoding header for <code>br</code> or <code>gzip</code> before
		choosing a decoder.
	</p>

	<h3>About the Compression Tool</h3>
	<p>
		Welcome to our free online compression tool, designed to compress plain text using GZIP,
		Deflate, and ZIP. Compression reduces file sizes, making transfers more efficient and storage
		less costly. This tool provides instant results along with detailed metrics, including
		compression ratio, original size, and compressed size.
	</p>

	<h3>What is Compression?</h3>
	<p>
		Compression is the process of reducing the size of data by encoding it in a more efficient way.
		This allows you to save storage space and speed up data transfer. Our tool provides a simple and
		honest view of the formats it actually generates, with outputs available in both Base64 and Hex.
	</p>
</div>

{#if phase === 'below-guide'}<AdUnit placement="toolResult" />{/if}

<div class="description">
	<h3>How to Use the Compression Tool</h3>
	<p>Follow these steps to compress your data:</p>
	<ol>
		<li>Enter your plain text into the text box provided.</li>
		<li>
			Select your desired compression algorithm: GZIP, Deflate, ZIP, or ZIP (Max Compression).
		</li>
		<li>Click the "Compress" button to generate the compressed data.</li>
		<li>The compressed result will be displayed in Base64 and Hex formats.</li>
		<li>You will also see the compression ratio, original size, and compressed size.</li>
	</ol>

	<h3>GZIP or ZIP: what is the difference?</h3>
	<p>
		ZIP is an archive. It can hold many files and folders with their names, compresses each file
		separately, usually with Deflate, and lists them in a central directory at the end. GZIP
		compresses a single stream of data. To pack several files, tools first join them with tar, which
		is why you see <code>.tar.gz</code> files. For one text, both use the same Deflate compression,
		so the difference is the wrapper: ZIP adds {hello.zip - hello.deflate} bytes here and GZIP adds {hello.gzip -
			hello.deflate}. To turn a .txt, .csv or .log file into a file you can download, use
		<a href={resolve('/compress-text-file', {})}>Compress Text File</a>.
	</p>

	<h3>What is the difference between GZIP, Deflate and zlib?</h3>
	<p>
		All three carry the same Deflate data. GZIP adds a 10-byte header and an 8-byte trailer with a
		CRC-32 checksum and the original size. zlib normally adds a 2-byte header and a 4-byte Adler-32
		checksum. This tool's Deflate option returns raw Deflate with no header or checksum.
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed external reference page -->
		<a href="https://www.rfc-editor.org/rfc/rfc9110.html#section-8.4.1.2" rel="noreferrer"
			>RFC 9110</a
		>
		defines <code>Content-Encoding: deflate</code> as the zlib format, but some servers have sent raw
		Deflate under that name. That mix-up is one reason GZIP is the safer choice for HTTP.
	</p>

	<h3>Is Brotli smaller than GZIP?</h3>
	<p>
		Usually, for text. Brotli ships with a built-in dictionary of about 120 KB of common words and
		phrases, so it can shorten text that GZIP has to store in full the first time it appears. In the
		measurement below it made the JSON sample
		{json.gzip - json.brotli} bytes smaller than GZIP. Brotli is mainly used for web traffic, where it
		appears as
		<code>Content-Encoding: br</code>. This tool does not create Brotli, and a Brotli stream is not
		GZIP data, so a GZIP decoder cannot read it.
	</p>

	<h3>Why did my compressed text get bigger?</h3>
	<p>
		Every format adds headers and a checksum, and a short text has too little repetition to make up
		for them. In the table, <code>Hello</code> grows from {hello.original} bytes to {hello.gzip} bytes
		as GZIP. Compression pays off once the text repeats words or structure. The JSON sample shrinks from
		{json.original} bytes to {json.gzip} bytes with GZIP, {jsonSaved}% smaller.
	</p>
	<FactTable
		caption="Measured sizes in bytes"
		head={['Format', hello.name, json.name]}
		rows={[
			['Original', hello.original, json.original],
			['GZIP', hello.gzip, json.gzip],
			['Deflate', hello.deflate, json.deflate],
			['zlib', hello.zlib, json.zlib],
			['ZIP', hello.zip, json.zip],
			['Brotli', hello.brotli, json.brotli]
		]}
	/>
	<p>
		GZIP, Deflate, zlib and ZIP use compression level 6, as this tool does. Brotli was measured with
		Node.js at its default quality 11. The JSON sample is <code>{jsonSampleSource}</code>.
	</p>

	<h3>Is GZIP compression lossless?</h3>
	<p>
		Yes. GZIP, Deflate, zlib, ZIP and Brotli all restore the exact original bytes. GZIP and ZIP also
		store a CRC-32 checksum, so a damaged file is detected when it is decompressed. Test a result in
		the <a href={resolve('/smart-decoder', {})}>Smart Decoder</a>, which reads GZIP in Base64 or
		Hex.
	</p>

	<FaqList {questions} />
</div>

<style>
	.container {
		margin: 20px auto;
		padding: 20px;
		border: 1px solid var(--bg-3);
		border-radius: 8px;
		background-color: var(--bg-2);
		color: var(--fg-1);
	}

	.form-group {
		margin-bottom: 20px;
	}

	label {
		display: block;
		font-weight: bold;
		margin-bottom: 8px;
	}

	textarea,
	select,
	button {
		width: 100%;
		padding: 10px;
		margin-top: 5px;
		border-radius: 4px;
		border: 1px solid var(--bg-3);
		font-size: 1em;
		background-color: var(--bg-1);
		color: var(--fg-1);
	}

	textarea[readonly] {
		background-color: var(--bg-2);
		color: var(--fg-1);
	}

	button {
		border: none;
		background-color: var(--link);
		color: var(--bg-1);
		cursor: pointer;
	}

	.metrics {
		margin-top: 10px;
		color: var(--fg-2);
	}

	ol {
		padding-left: 20px;
	}
</style>
