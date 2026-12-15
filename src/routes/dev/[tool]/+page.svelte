<script lang="ts">
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { developers } from '$lib/tools/catalog';
	import { onDestroy } from 'svelte';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	let input = '',
		output = '',
		notice = '',
		zone = 'UTC',
		hour = 9,
		minute = 0,
		weekdays = true;
	let worker: Worker | undefined;
	let timer: ReturnType<typeof setTimeout>;
	function stop() {
		clearTimeout(timer);
		worker?.terminate();
		worker = undefined;
	}
	function reset() {
		stop();
		output = '';
		notice = '';
	}
	function change(value: string) {
		reset();
		input = value;
	}
	$: if (data.id) change('');
	onDestroy(stop);
	function finish(status: string, result = '') {
		stop();
		output = result;
		notice =
			status === 'success'
				? 'Result ready.'
				: status === 'cancel'
					? 'Cancelled.'
					: status === 'timeout'
						? 'Time limit reached. Use a smaller example.'
						: 'Check the input format against the example below.';
		trackToolsUsageEvent(data.id, 'convert', {
			outcome: status,
			sample: Number(input === data.sample)
		});
	}
	function run() {
		reset();
		if (input.length > 250000) {
			notice = 'Use at most 250,000 characters.';
			return;
		}
		try {
			const task = new Worker(new URL('../../../lib/tools/developer.worker.ts', import.meta.url), {
				type: 'module'
			});
			worker = task;
			task.onmessage = ({ data }) => {
				if (worker === task) finish(data.error ? 'invalid' : 'success', data.result);
			};
			task.onerror = () => {
				if (worker === task) finish('error');
			};
			timer = setTimeout(() => finish('timeout'), 10000);
			task.postMessage({ id: data.id, input, zone });
		} catch {
			finish('error');
		}
	}
	async function copy() {
		try {
			await navigator.clipboard.writeText(output);
			notice = 'Copied.';
		} catch {
			notice = 'Select the result and copy it manually.';
		}
	}
</script>

<SeoHead
	title={data.title + ' Online | TxtWizard'}
	description={data.description}
	path={data.href}
/>
<main class="workspace">
	<a href={resolve('/', {})} class="kicker">TxtWizard / Developer tools</a>
	<h1>{data.title}</h1>
	<p>{data.description}</p>
	<section class="paper">
		{#if data.id === 'cron'}
			<div class="bar">
				<label>Hour <input type="number" min="0" max="23" bind:value={hour} /></label>
				<label>Minute <input type="number" min="0" max="59" bind:value={minute} /></label>
				<label><input type="checkbox" bind:checked={weekdays} /> Weekdays only</label>
				<button
					disabled={!Number.isInteger(hour) ||
						hour < 0 ||
						hour > 23 ||
						!Number.isInteger(minute) ||
						minute < 0 ||
						minute > 59}
					on:click={() => change([minute, hour, '*', '*', weekdays ? '1-5' : '*'].join(' '))}
					>Generate</button
				>
				<label
					>Time zone <select bind:value={zone} on:change={reset}
						>{#each ['UTC', ...Intl.supportedValuesOf('timeZone')] as tz (tz)}<option>{tz}</option
							>{/each}</select
					></label
				>
			</div>
		{/if}
		<div class="bar">
			<label for="source">{data.id === 'uuid' ? 'Quantity' : 'Input'}</label><button
				class="push"
				disabled={!!input}
				on:click={() => change(data.sample)}>Try example</button
			>
		</div>
		<textarea
			id="source"
			rows={['uuid', 'cron', 'regex'].includes(data.id) ? 2 : 7}
			spellcheck="false"
			bind:value={input}
			on:input={reset}
			placeholder={data.sample}
		></textarea>
		<div class="bar">
			<button on:click={() => change('')}>Clear</button>
			{#if worker}<button class="push" on:click={() => finish('cancel')}>Cancel</button
				>{:else}<button class="push go" on:click={run} disabled={!input.trim()}>Run</button>{/if}
		</div>
		<div role="status">{worker ? 'Working…' : notice}</div>
		{#if output}
			<div class="bar">
				<label for="result">{data.id === 'json-repair' ? 'Repaired preview' : 'Result'}</label
				><button class="push" on:click={copy}>Copy</button>
			</div>
			<textarea id="result" readonly rows="8" value={output} spellcheck="false"></textarea>
		{/if}
	</section>
	<h2>How to use {data.title}</h2>
	<p>{data.guide}</p>
	<pre>{data.sample}</pre>
	<p>Processing stays in your browser. Remove secrets before using any online tool.</p>
	<AdUnit placement="toolResult" />
	<h2>More developer tools</h2>
	<div class="bar">
		{#each developers.filter((d) => d.id !== data.id) as other (other.id)}<a
				href={resolve('/dev/[tool]', { tool: other.id })}>{other.title}</a
			>{/each}
	</div>
</main>
