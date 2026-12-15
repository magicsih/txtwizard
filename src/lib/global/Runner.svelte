<script lang="ts">
	import { resolve } from '$app/paths';
	import { ui, active, categoryName } from '$lib/i18n/ui';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import ToolList from '$lib/components/directory/ToolList.svelte';
	import { categories } from '$lib/tools/directory';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import type { Utility } from './model';
	import '$lib/tools/tool.css';
	export let tool: Utility;
	const category = categories.find((c) => c.id === tool.category)!;
	const nearby = category.groups
		.filter((g) => g.name === tool.group)
		.concat(category.groups.filter((g) => g.name !== tool.group))
		.flatMap((g) => g.tools)
		.filter((t) => t.href !== '/tools/' + tool.id)
		.slice(0, 3);
	const initial = tool.fields.map((f) => f[1]);
	let values = initial.slice(),
		output = '',
		invalid = '',
		busy = false,
		copied = false,
		serial = 0;
	let result: HTMLTextAreaElement;
	function clear() {
		serial++;
		output = '';
		copied = false;
		invalid = '';
		busy = false;
	}
	function reset() {
		values = initial.slice();
		clear();
	}
	function swap() {
		[values[1], values[2]] = [values[2], values[1]];
		clear();
	}
	async function run() {
		clear();
		const token = serial;
		busy = true;
		try {
			if (
				values.some(
					(v, i) =>
						!v.trim() || v.length > 200000 || (!tool.fields[i][2] && !Number.isFinite(Number(v)))
				)
			)
				throw Error();
			const next = await tool.run(values.slice(), $active);
			if (token !== serial) return;
			output = next || '∅';
			trackToolsUsageEvent(tool.id, 'run', { outcome: 'success' });
		} catch (error) {
			if (token === serial)
				invalid = error instanceof Error && error.message ? error.message : $ui.error;
		} finally {
			if (token === serial) busy = false;
		}
	}
	async function copy() {
		try {
			await navigator.clipboard.writeText(output);
			copied = true;
		} catch {
			result.focus();
			result.select();
		}
	}
	$: colors =
		tool.category === 'design'
			? [...new Set(output.match(/#[\da-f]{6}\b/gi) ?? [])].slice(0, 24)
			: [];
</script>

<main class="workspace directory">
	<a class="kicker" href={resolve('/[category]', { category: tool.category })}
		>{categoryName($ui, tool.category)} / {tool.group}</a
	>
	<h1 dir="auto">{tool.title}</h1>
	<p lang="en" dir="auto">{tool.description}</p>
	{#if tool.category === 'finance'}<small lang="en"
			>Illustrative estimates in USD. Rates and fees stay fixed unless specified. Taxes and
			inflation are excluded unless entered.</small
		>{/if}
	<form class="paper" on:submit|preventDefault={run} on:input={clear} novalidate>
		<div class="inputs">
			{#each tool.fields as [label, , kind], i (i)}
				<label class:large={kind === 'area'}>
					{tool.category === 'units' ? [$ui.value, $ui.from, $ui.to][i] : label}
					{#if Array.isArray(kind)}<select bind:value={values[i]}
							>{#each kind as item (item)}<option value={item}>{item}</option>{/each}</select
						>
					{:else if kind === 'area'}<textarea
							rows="6"
							maxlength="200000"
							spellcheck="false"
							bind:value={values[i]}
							dir="auto"
						></textarea>
					{:else if kind === 'color'}
						<span class="color-field"
							><input
								type="color"
								value={values[i]}
								on:input={(e) => (values[i] = e.currentTarget.value)}
							/><input
								type="text"
								aria-label={label + ' HEX'}
								maxlength="7"
								bind:value={values[i]}
								dir="ltr"
							/></span
						>
					{:else}<input
							type={kind ?? 'number'}
							value={values[i]}
							on:input={(e) => (values[i] = e.currentTarget.value)}
							step="any"
							maxlength="200000"
							autocomplete="off"
							dir="auto"
						/>
					{/if}
				</label>
			{/each}
		</div>
		<div class="bar">
			<button type="submit" class="go" disabled={busy}>{busy ? '…' : $ui.run}</button>
			{#if tool.category === 'units'}<button type="button" on:click={swap}>{$ui.swap}</button>{/if}
			<button type="button" on:click={reset}>{$ui.reset}</button>
		</div>
		{#if invalid}<p role="alert">{invalid}</p>{/if}
		{#if output}
			<div class="bar">
				<strong role="status">{$ui.result}</strong><button
					class="push"
					type="button"
					on:click={copy}>{copied ? $ui.copied : $ui.copy}</button
				>
			</div>
			{#if colors.length}<div class="swatches">
					{#each colors as color (color)}<span style:background={color} title={color}></span>{/each}
				</div>{/if}
			<textarea
				aria-label={$ui.result}
				dir={tool.category === 'units' ? 'ltr' : 'auto'}
				bind:this={result}
				readonly
				rows={Math.min(14, Math.max(2, output.split('\n').length + 1))}
				value={output}
			></textarea>
		{/if}
	</form>
	<h2>{$ui.guide}</h2>
	<p lang="en" dir="auto">{tool.guide}</p>
	<AdUnit placement="toolResult" />
	{#if nearby.length}
		<h2>{$ui.related}</h2>
		<ToolList items={nearby} source="related" />
	{/if}
</main>

<style>
	.inputs input[type='color'] {
		padding: 4px;
	}
	.color-field {
		display: flex;
		gap: 0.4rem;
		align-items: center;
	}
	.color-field input[type='color'] {
		width: 60px;
		flex-shrink: 0;
	}

	form.paper {
		display: block;
	}
	select {
		direction: ltr;
	}
	.bar .push {
		margin-left: 0;
		margin-inline-start: auto;
	}
	main.workspace {
		max-width: 55rem;
		margin: 2.5rem auto;
	}
	.inputs {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr));
	}
	.inputs label {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
		margin: 0;
		justify-content: flex-end;
	}
	.inputs input {
		width: 100%;
	}
	.inputs .large {
		grid-column: 1/-1;
	}
	.paper button {
		padding: 0.6rem 1rem;
		border: 1px solid var(--line);
		min-height: 44px;
	}
	.paper .go {
		background: var(--accent);
		color: var(--bg-1);
		min-width: 112px;
	}
	.bar {
		margin-top: 18px;
	}
	[role='alert'] {
		color: var(--danger-text);
	}
	textarea[readonly] {
		background: var(--wash);
	}
	.swatches {
		display: flex;
		flex-wrap: wrap;
		margin-bottom: 0.8rem;
	}
	.swatches span {
		min-width: 44px;
		flex: 1;
		height: 60px;
	}
</style>
