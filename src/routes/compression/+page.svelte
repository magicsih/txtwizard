<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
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
	const faqStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: [
			{
				'@type': 'Question',
				name: 'Does this tool upload my text?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'No. Compression runs in your browser, so the input stays on your device.'
				}
			},
			{
				'@type': 'Question',
				name: 'What is the difference between ZIP and ZIP (Max Compression)?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'Both create ZIP output, but the max mode uses stronger compression settings and may be slower.'
				}
			},
			{
				'@type': 'Question',
				name: 'Why are both Base64 and Hex shown?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'They make binary compressed output easier to inspect, copy, and reuse in other tools.'
				}
			}
		]
	};
</script>

<SeoHead
	title={pageTitle}
	description={pageDescription}
	path="/compression"
	structuredData={faqStructuredData}
/>
<ToolLanguages path="/compression" code="en" />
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
	<h3>Compression Algorithms Supported</h3>
	<ul>
		<li>
			<strong>GZIP:</strong> A widely used compression format, especially on the web, with a good balance
			between size reduction and speed.
		</li>
		<li>
			<strong>Deflate:</strong> A fast and efficient compression algorithm commonly used in ZIP, PNG,
			and HTTP payloads.
		</li>
		<li>
			<strong>ZIP:</strong> Standard ZIP archive output containing a single text file.
		</li>
		<li>
			<strong>ZIP (Max Compression):</strong> ZIP output using more aggressive compression settings for
			smaller files at the cost of speed.
		</li>
	</ul>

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

	<h3>Benefits of Data Compression</h3>
	<ul>
		<li>
			<strong>Reduced File Sizes:</strong> Smaller files are faster to upload, download, and transfer.
		</li>
		<li>
			<strong>Efficient Storage:</strong> Compression lets you store more data in less space.
		</li>
		<li>
			<strong>Improved Network Speed:</strong> Less data over the wire improves performance in low-bandwidth
			environments.
		</li>
		<li>
			<strong>Clear Output Format:</strong> The tool now labels output formats to match the actual generated
			compression type.
		</li>
	</ul>

	<h3>Frequently Asked Questions</h3>
	<dl>
		<dt>Does this tool upload my text?</dt>
		<dd>No. Compression runs in your browser, so the input stays on your device.</dd>
		<dt>What is the difference between ZIP and ZIP (Max Compression)?</dt>
		<dd>
			Both create ZIP output, but the max mode uses stronger compression settings and may be slower.
		</dd>
		<dt>Why are both Base64 and Hex shown?</dt>
		<dd>They make binary compressed output easier to inspect, copy, and reuse in other tools.</dd>
	</dl>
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
