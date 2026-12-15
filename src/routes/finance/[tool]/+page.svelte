<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { resolve } from '$app/paths';
	import { finance } from '$lib/tools/catalog';
	import { schedule } from '$lib/tools/finance';
	import '$lib/tools/tool.css';
	import type { PageData } from './$types';
	export let data: PageData;
	let principal = 1200,
		rate = 0,
		months = 12,
		extra = 0,
		saved: number | undefined;
	const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format;
	function reset(id: string) {
		principal = 1200;
		rate = id === 'loan' ? 0 : 5;
		months = 12;
		extra = id === 'goal' ? 3000 : id === 'compound' ? 100 : 0;
		saved = undefined;
	}
	function model(...args: Parameters<typeof schedule>) {
		try {
			return schedule(...args);
		} catch {
			return;
		}
	}
	$: reset(data.id);
	$: result = model(data.id, principal, rate, months, extra);
</script>

<SeoHead title={data.title + ' | TxtWizard'} path={data.href} description={data.description} />
<main class="workspace">
	<a href={resolve('/', {})} class="kicker">TxtWizard / Finance</a>
	<h1>{data.title}</h1>
	<p>{data.description}</p>
	<div class="paper">
		<p>Edit the example to see a new estimate.</p>
		<div class="bar">
			<label
				>{data.id === 'loan' ? 'Loan amount' : 'Starting balance'} ($)<input
					type="number"
					min="0"
					step="any"
					bind:value={principal}
				/></label
			>
			<label
				>Annual rate (%)<input
					type="number"
					min="0"
					max="100"
					step="any"
					bind:value={rate}
				/></label
			>
			<label>Months (1–600)<input type="number" min="1" max="600" bind:value={months} /></label>
			{#if data.id !== 'loan'}<label
					>{data.id === 'goal' ? 'Target balance' : 'Monthly deposit'} ($)<input
						type="number"
						min="0"
						step="any"
						bind:value={extra}
					/></label
				>{/if}
		</div>
		<div aria-live="polite">
			{#if result}
				<h2>
					{data.id === 'goal'
						? 'Required monthly deposit'
						: data.id === 'loan'
							? 'Monthly payment'
							: 'Final balance'}
				</h2>
				<output>{dollars(result.value)}</output>
				<p>Total interest · {dollars(result.total)}</p>
				{#if saved !== undefined}<p>
						Baseline {dollars(saved)} · Change {dollars(result.value - saved)}
					</p>{/if}
			{:else}<p role="alert">
					Use nonnegative amounts up to one trillion dollars, 0–100% and 1–600 whole months. Reduce
					the amounts if the balance is too large.
				</p>{/if}
		</div>
		<div class="bar">
			<button on:click={() => reset(data.id)}>Reset</button><button
				class="push go"
				disabled={!result}
				on:click={() => {
					saved = result?.value;
					trackToolsUsageEvent(data.id, 'compare', { outcome: 'success' });
				}}>Save for comparison</button
			>
		</div>
		{#if result}
			<details>
				<summary>Monthly schedule</summary>
				<div class="sheet" role="region" aria-label="Monthly schedule">
					<table>
						<thead
							><tr
								><th>Month</th><th>{data.id === 'loan' ? 'Payment' : 'Deposit'}</th><th>Interest</th
								><th>Balance</th></tr
							></thead
						>
						<tbody
							>{#each result.rows as row (row.month)}<tr
									><td>{row.month}</td><td>{dollars(row.flow)}</td><td>{dollars(row.interest)}</td
									><td>{dollars(row.balance)}</td></tr
								>{/each}</tbody
						>
					</table>
				</div>
			</details>
		{/if}
	</div>
	<h2>How the estimate works</h2>
	<p>
		The monthly rate is the fixed nominal annual rate divided by 12. Interest accrues before each
		month-end {data.id === 'loan' ? 'payment' : 'deposit'}. The table rounds only for display.
		Amounts exclude fees, insurance and taxes.
	</p>
	{#if data.id === 'loan'}
		<p>
			Each payment covers interest on the previous balance first. The rest reduces principal. The
			equal payment brings the balance to zero by the final month. At 0%, divide the borrowed amount
			by the number of months.
		</p>
		<a href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/"
			>CFPB guide to principal and interest</a
		>
	{:else}
		<p>
			Each month the balance grows by the monthly interest plus the deposit. {data.id === 'goal'
				? 'The calculator subtracts the future value of the starting balance from your target and divides the gap by the future value of a recurring $1 deposit. A zero result means no additional deposit is needed under these assumptions.'
				: 'A deposit begins earning interest the following month.'}
		</p>
		<a
			href="https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"
			>Investor.gov compound interest calculator</a
		>
	{/if}
	<p>Illustrative scenario only. Actual terms and returns may differ.</p>
	<AdUnit placement="toolResult" />
	<div class="bar">
		{#each finance.filter((x) => x.id !== data.id) as x (x.id)}<a
				href={resolve('/finance/[tool]', { tool: x.id })}>{x.title}</a
			>{/each}
	</div>
</main>

<style>
	label {
		min-width: 0;
		flex: 1 1 200px;
	}
	input {
		display: block;
		width: 100%;
		margin: 0.4rem 0;
	}
	output {
		font-size: 2rem;
		color: var(--link);
		font-weight: bold;
	}
	summary {
		cursor: pointer;
	}
	.sheet {
		overflow: auto;
		max-height: 24rem;
	}
	table {
		width: 100%;
		text-align: right;
		white-space: nowrap;
	}
	td,
	th {
		padding: 0.45rem;
		border-bottom: 1px solid var(--bg-3);
	}
</style>
