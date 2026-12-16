<script lang="ts">
	import { packs, type Language } from '$lib/i18n/ui';
	import { copy } from './copy';
	import { calculate, configs, display } from './math';
	export let slug: string;
	export let lang: Language;
	let values: string[] = [];
	let results: ReturnType<typeof calculate> = [];
	let failed = false;
	$: tool = configs[slug];
	$: unitMode = slug === 'btc-satoshi' || slug === 'eth-units';
	$: words = copy[lang];
	$: ui = packs[lang];
	$: reset(slug, lang);
	function invalidate() {
		results = [];
		failed = false;
	}
	function reset(id: string, language: Language) {
		invalidate();
		values = configs[id].example.map((value, i) => {
			const field = configs[id].fields[i];
			return Array.isArray(field[1])
				? value
				: value
						.split('\n')
						.map((part) => display(part, language))
						.join('\n');
		});
	}
	function run() {
		invalidate();
		try {
			results = calculate(slug, values, lang);
		} catch {
			failed = true;
		}
	}
	function clear() {
		invalidate();
		values = tool.fields.map(([, options]) => (Array.isArray(options) ? options[0] : ''));
	}
	function example() {
		reset(slug, lang);
		run();
	}
</script>

<section class="crypto-math paper">
	<form on:submit|preventDefault={run} autocomplete="off">
		<div class="inputs">
			{#each tool.fields as [label, unit], i (label)}
				<label>
					<span
						>{words[label]}{#if typeof unit === 'string'}
							&nbsp;<bdi>({unit})</bdi>{/if}</span
					>
					{#if Array.isArray(unit)}
						<select data-math-field={i} bind:value={values[i]} on:change={invalidate}>
							{#each unit as option (option)}<option value={option}>{option}</option>{/each}
						</select>
					{:else if label === 'prices'}
						<textarea
							data-math-field={i}
							dir="ltr"
							maxlength="5000"
							rows="4"
							spellcheck="false"
							bind:value={values[i]}
							on:input={invalidate}
						></textarea>
					{:else}
						<input
							data-math-field={i}
							dir="ltr"
							type="text"
							inputmode="decimal"
							maxlength="98"
							spellcheck="false"
							bind:value={values[i]}
							on:input={invalidate}
						/>
					{/if}
				</label>
			{/each}
		</div>
		<div class="bar">
			<button data-math-run class="go" type="submit">{ui.run}</button>
			<button data-math-example type="button" on:click={example}>{ui.example}</button>
			<button data-math-reset type="button" on:click={clear}>{ui.clear}</button>
		</div>
	</form>
	{#if failed}<p role="alert">{ui.error} {unitMode ? words.manual : words.invalid}</p>{/if}
	{#if results.length}
		<div class="results" aria-live="polite">
			<h2>{ui.result}</h2>
			{#each results as row, i (i)}
				<div class="row">
					<span>{row.unit && unitMode ? row.unit : words[row.label]}</span>
					<output data-value={row.value} class:negative={row.value.startsWith('-')} dir="ltr"
						>{display(row.value, lang)}{row.unit && !unitMode ? ' ' + row.unit : ''}</output
					>
				</div>
			{/each}
		</div>
	{/if}
	<p class="note">{unitMode ? words.manual : words.estimate}</p>
	{#if tool.rule}<bdi dir="ltr">{tool.rule}</bdi>{/if}
	{#if tool.source}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed external reference pages -->
		<a class="guide-link" href={tool.source} target="_blank" rel="noopener noreferrer">{ui.guide}</a
		>{/if}
</section>

<style>
	form {
		display: block;
	}
	.inputs {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: 1rem;
	}
	.inputs label {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		margin: 0;
		gap: 0.45rem;
		justify-content: flex-end;
		min-width: 0;
	}
	.inputs input,
	.inputs select,
	.inputs textarea {
		width: 100%;
		font-weight: 400;
		font-variant-numeric: tabular-nums;
	}
	.bar {
		margin-top: 1.25rem;
	}
	.crypto-math h2 {
		font-size: 1.06rem;
		margin: 0.35rem 0 0.65rem;
	}
	.results {
		background: var(--surface-muted);
		color: var(--surface-muted-text);
		border-radius: 0.75rem;
		padding: 1rem;
	}
	.row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.3rem 1rem;
		flex-wrap: wrap;
		border-top: 1px solid var(--bg-3);
		padding: 0.68rem 0;
	}
	.row output {
		font-weight: 650;
		overflow-wrap: anywhere;
		min-width: 0;
		max-width: 100%;
		font-size: 1.1rem;
		font-variant-numeric: tabular-nums;
	}
	.negative,
	[role='alert'] {
		color: var(--danger-text);
	}
	.note {
		font-size: 0.94rem;
		color: var(--fg-2);
		margin: 1.2rem 0 0.65rem;
	}
	.guide-link {
		display: inline-block;
		margin-inline-start: 0.45rem;
	}
</style>
