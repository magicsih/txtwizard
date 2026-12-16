<script lang="ts">
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import {
		compressText,
		getCompressionLabel,
		COMPRESSION_ALGORITHMS,
		type CompressionAlgorithm
	} from '$lib/utils/compression';
	import { localePath } from '$lib/tools/language';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	$: labels = data.labels;
	let input = '',
		format: CompressionAlgorithm = 'gzip',
		large = false;
	let result: ReturnType<typeof compressText> | undefined;
	function reset() {
		result = undefined;
		large = false;
	}
	$: if (data.lang) {
		reset();
		input = '';
		format = 'gzip';
	}
	function run() {
		reset();
		large = input.length > 1048576 || new TextEncoder().encode(input).length > 1048576;
		if (!large) result = compressText(input, format);
		trackToolsUsageEvent('compression', 'compress', {
			algorithm: format,
			outcome: large ? 'limit' : 'success',
			language: data.lang,
			sample: Number(input === labels.example)
		});
	}
</script>

<SeoHead
	title={labels.title + ' | TxtWizard'}
	description={labels.description}
	path={localePath(data.lang)}
/>
<main class="workspace" lang={data.lang}>
	<ToolLanguages path="/compression" code={data.lang} />
	<h1>{labels.title}</h1>
	<p>{labels.description}</p>
	<div class="paper">
		<div class="bar">
			<label
				>{labels.format}<select bind:value={format} on:change={reset}
					>{#each COMPRESSION_ALGORITHMS as id (id)}<option value={id}
							>{id === 'zip-max' ? labels.maxZip : getCompressionLabel(id)}</option
						>{/each}</select
				></label
			>
			<button class="push" disabled={!!input} on:click={() => (input = labels.example)}
				>{labels.sample}</button
			>
		</div>
		<label for="plainText">{labels.input} (UTF-8)</label>
		<textarea dir="auto" id="plainText" rows="5" bind:value={input} on:input={reset}></textarea>
		<button class="go" disabled={!input} on:click={run}>{labels.run}</button>
		{#if large}<p role="alert">{labels.limit}</p>{/if}
		{#if result}
			<p role="status">
				{result.metrics.originalSize} B → {result.metrics.outputSize} B · {labels.savings}
				{result.metrics.compressionRatio}%
			</p>
			<label>Base64<textarea dir="ltr" readonly value={result.base64}></textarea></label>
			<label>Hex<textarea dir="ltr" readonly value={result.hex}></textarea></label>
		{/if}
	</div>
	<h2>{labels.question}</h2>
	<p>{labels.answer}</p>
	<pre>{labels.example}</pre>
	<p><a href={resolve('/smart-decoder', {})}>{labels.recover}</a></p>
	<AdUnit placement="toolResult" label={labels.ad} />
</main>

<style>
	.paper label,
	.paper select,
	.paper textarea {
		display: block;
	}
	.paper textarea,
	.paper select {
		margin-top: 0.4rem;
	}
	.paper label {
		margin-bottom: 0.7rem;
	}
</style>
