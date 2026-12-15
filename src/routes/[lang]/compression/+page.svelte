<script lang="ts">
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import CompressionLanguages from '$lib/components/CompressionLanguages.svelte';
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
			sample: Number(input === labels[9])
		});
	}
</script>

<SeoHead title={labels[0] + ' | TxtWizard'} description={labels[1]} path={localePath(data.lang)} />
<main class="workspace" lang={data.lang}>
	<CompressionLanguages code={data.lang} />
	<h1>{labels[0]}</h1>
	<p>{labels[1]}</p>
	<div class="paper">
		<div class="bar">
			<label
				>{labels[2]}<select bind:value={format} on:change={reset}
					>{#each COMPRESSION_ALGORITHMS as id (id)}<option value={id}
							>{getCompressionLabel(id)}</option
						>{/each}</select
				></label
			>
			<button class="push" disabled={!!input} on:click={() => (input = labels[9])}
				>{labels[4]}</button
			>
		</div>
		<label for="plainText">{labels[3]} (UTF-8)</label>
		<textarea id="plainText" rows="5" bind:value={input} on:input={reset}></textarea>
		<button class="go" disabled={!input} on:click={run}>{labels[5]}</button>
		{#if large}<p role="alert">{labels[12]}</p>{/if}
		{#if result}
			<p role="status">
				{result.metrics.originalSize} B → {result.metrics.outputSize} B · {labels[6]}
				{result.metrics.compressionRatio}%
			</p>
			<label>Base64<textarea readonly value={result.base64}></textarea></label>
			<label>Hex<textarea readonly value={result.hex}></textarea></label>
		{/if}
	</div>
	<h2>{labels[7]}</h2>
	<p>{labels[8]}</p>
	<pre>{labels[9]}</pre>
	<p><a href={resolve('/smart-decoder', {})}>{labels[10]}</a></p>
	<AdUnit placement="toolResult" label={labels[11]} />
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
