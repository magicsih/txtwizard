<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { resolve } from '$app/paths';
	import { calculators, calculate } from '$lib/tools/business';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	$: tool = calculators[data.index];
	let values: number[] = [],
		saved: number | undefined,
		retention = 95,
		acquisition = 0,
		format = 'Banner',
		comparison = '';
	function reset(index: number) {
		values = calculators[index].fields.map((f) => f[1]);
		saved = undefined;
		retention = 95;
		acquisition = 0;
		format = 'Banner';
	}
	$: reset(data.index);
	function evaluate(index: number, v: number[], r: number, cost: number) {
		try {
			const value = calculate(calculators[index], v);
			if (
				calculators[index].id === 'app-revenue' &&
				(!Number.isFinite(r) || r < 0 || r > 100 || !Number.isFinite(cost) || cost < 0)
			)
				return;
			return value;
		} catch {
			return;
		}
	}
	$: result = evaluate(data.index, values, retention, acquisition);
	const fmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });
	function compare() {
		if (result === undefined) return;
		saved = result;
		comparison = tool.id === 'app-revenue' ? format : 'Saved';
		trackToolsUsageEvent(tool.id, 'compare', { outcome: 'success' });
	}
</script>

<SeoHead
	title={tool.title + ' Calculator | TxtWizard'}
	description={tool.description}
	path={tool.href}
/>
<main class="workspace">
	<a class="kicker" href={resolve('/', {})}>TxtWizard / Business calculators</a>
	<h1>{tool.title}</h1>
	<p>{tool.description}</p>
	<div class="paper">
		<p>Start with the example values. Change any field to update the estimate.</p>
		<div class="fields">
			{#if tool.id === 'app-revenue'}
				<label
					>Ad format <select bind:value={format}
						><option>Banner</option><option>Interstitial</option><option>Rewarded</option></select
					></label
				>
			{/if}
			{#each tool.fields as field, i (field[0])}
				<label>{field[0]}<input type="number" min="0" step="any" bind:value={values[i]} /></label>
			{/each}
			{#if tool.id === 'app-revenue'}
				<label
					>Daily retention (%)<input
						type="number"
						min="0"
						max="100"
						bind:value={retention}
					/></label
				>
				<label
					>Acquisition cost per user ($)<input
						type="number"
						min="0"
						step="any"
						bind:value={acquisition}
					/></label
				>
			{/if}
		</div>
		<div aria-live="polite">
			{#if result !== undefined}
				<h2>{tool.id === 'app-revenue' ? format : 'Estimate'}</h2>
				<output>{fmt.format(result)} {tool.unit}</output>
				{#if saved !== undefined}
					<div class="comparison">
						{comparison} · {fmt.format(saved)}
						{tool.unit}
						<meter
							aria-label="Saved magnitude"
							min="0"
							max={Math.max(1, Math.abs(saved), Math.abs(result))}
							value={Math.abs(saved)}
						></meter>
						Current · {fmt.format(result)}
						{tool.unit}
						<meter
							aria-label="Current magnitude"
							min="0"
							max={Math.max(1, Math.abs(saved), Math.abs(result))}
							value={Math.abs(result)}
						></meter>
						Difference · {fmt.format(result - saved)}
						{tool.unit}
					</div>
				{/if}
				{#if tool.id === 'app-revenue'}
					<p>30 days with constant traffic · ${fmt.format(result * 30)}</p>
					<p>
						30-day cohort after acquisition · ${fmt.format(
							Array.from({ length: 30 }, (_, d) => result * (retention / 100) ** d).reduce(
								(a, b) => a + b,
								0
							) -
								values[0] * acquisition
						)}
					</p>
				{:else if tool.id === 'margin' && result < 0}<p>Direct costs exceed revenue.</p>{/if}
			{:else}
				<p role="alert">
					Check the values. Use nonnegative numbers, percentages up to 100 and a positive
					denominator. Losses or breaks cannot exceed the starting amount.
				</p>
			{/if}
		</div>
		<div class="bar">
			<button on:click={() => reset(data.index)}>Reset</button><button
				class="push go"
				disabled={result === undefined}
				on:click={compare}>Save for comparison</button
			>
		</div>
	</div>
	<h2>Reading the result</h2>
	{#if tool.id === 'app-revenue'}<p>
			Choose a format to label your scenario. Supply your own eCPMs for that format in two countries
			or market groups. The second group receives the remainder of traffic. The cohort projection
			applies daily retention to the previous day, adds no new users and subtracts acquisition costs
			once.
		</p>{/if}
	<p>
		Save a baseline and edit a field to compare the two estimates. Bars compare absolute size.
		Amounts use US dollars and exclude taxes. Examples are illustrative. The baseline disappears
		when you leave.
	</p>
	<AdUnit placement="toolResult" />
	<div class="bar">
		{#each calculators.filter((c) => c.id !== tool.id) as c (c.id)}<a
				href={resolve('/calc/[tool]', { tool: c.id })}>{c.title}</a
			>{/each}
	</div>
</main>

<style>
	.fields {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 1rem;
	}
	input,
	select,
	meter {
		width: 100%;
		display: block;
		margin-top: 0.4rem;
	}
	output {
		display: block;
		color: var(--link);
		font-size: clamp(1.6rem, 5vw, 2.5rem);
		font-weight: 700;
	}
	.comparison {
		margin: 1rem 0;
	}
	meter {
		height: 1.2rem;
	}
</style>
