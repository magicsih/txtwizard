<script lang="ts">
	import { ui } from '$lib/i18n/ui';
	import { trackToolsUsageEvent } from '$lib/utils/analytics';
	import { controls, options } from './controls';
	import { fractions, clockTime, worksheet } from './learn';
	import Options from './Options.svelte';
	export let id: string;
	export let title: string;
	const seq = (count: number) => Array.from({ length: count }, (_, i) => i);
	const hasKey = ['sheet-table', 'sheet-lines', 'sheet-clocks', 'sheet-points'].includes(id);
	let values = controls[id].fields.map((f) => f[1]);
	let seed = 1,
		key = false;
	function parse(values: string[]) {
		try {
			return { data: options(id, values), error: '' };
		} catch (e) {
			return { data: [], error: e instanceof Error ? e.message : 'Invalid value.' };
		}
	}
	$: config = parse(values);
	$: n = Number(config.data[0]) || 1;
	$: lesson = worksheet(id === 'sheet-clocks' ? n : 5, seed);
	function print() {
		trackToolsUsageEvent(id, 'print', { outcome: 'success' });
		window.print();
	}
</script>

<div class="paper controls">
	<Options {id} bind:values invalidate={() => (key = false)} />
	<div class="bar">
		{#if hasKey && values[1] !== 'Reference'}
			<button
				data-next
				on:click={() => {
					seed++;
					key = false;
				}}>{$ui.next}</button
			>
			<button data-key aria-pressed={key} on:click={() => (key = !key)}
				>{key ? 'Hide answers' : 'Show answers'}</button
			>
		{/if}
		<button class="go push" disabled={!!config.error} on:click={print}>{$ui.print}</button>
	</div>
</div>
{#if config.error}<p role="alert">{config.error}</p>
{:else}
	<section class="sheet" dir="ltr" lang="en">
		<h2>{title}{key ? ' · Answers' : ''}</h2>
		{#if id === 'sheet-cards'}
			{#each config.data[0].split('\n') as pair, i (i)}
				<div class="pair">
					{#each pair.split('|') as side, j (j)}<strong>{side}</strong>{/each}
				</div>
			{/each}
		{:else}
			<svg viewBox="0 0 680 840" role="img" aria-label={title} width="680" height="840">
				{#if id === 'sheet-table'}
					{@const size = 650 / (n + 1)}
					{#each seq(n + 1) as row (row)}
						{#each seq(n + 1) as col (col)}
							<g transform={'translate(' + (15 + col * size) + ' ' + (40 + row * size) + ')'}>
								<rect
									width={size}
									height={size}
									fill={!row || !col ? '#e6f1ee' : 'white'}
									stroke="currentColor"
								/>
								<text x={size / 2} y={size / 2 + 6} font-size="19"
									>{!row || !col
										? row + col || '×'
										: config.data[1] === 'Practice' && !key && (col + row * 3 + seed) % 4 === 0
											? ''
											: row * col}</text
								>
							</g>
						{/each}
					{/each}
					<text x="340" y="745"
						>Multiply the first number in a row by the number above its column.</text
					>
				{:else if id === 'sheet-lines'}
					{#each seq(9) as row (row)}
						<g transform={'translate(40 ' + (36 + row * 90) + ')'}>
							<path d="M0 0h600" stroke="currentColor" />
							{#each seq(11) as i (i)}
								{@const missing = i > 1 && i < 10 && (i + row + seed) % 3 === 0}
								<path d={'M' + 60 * i + ' -9v18'} stroke="currentColor" />
								<text x={i * 60} y="36" fill={key && missing ? '#006653' : 'currentColor'}
									>{missing && !key ? '____' : (row * 4 + i + seed - 4) * n}</text
								>
							{/each}
						</g>
					{/each}
				{:else if id === 'sheet-fractions'}
					{#each seq(n) as row (row)}
						{@const w = 648 / (row + 1)}
						{#each seq(row + 1) as col (col)}
							<g transform={'translate(' + (16 + col * w) + ' ' + (28 + row * 62) + ')'}>
								<rect
									width={w}
									height="62"
									fill={col % 2 ? '#e2f2ed' : 'white'}
									stroke="currentColor"
								/>
								<text x={w / 2} y="34">{fractions(1, row + 1)}</text>
							</g>
						{/each}
					{/each}
					<text x="340" y="818">Find matching edges in different rows.</text>
				{:else if id === 'sheet-clocks'}
					{#each lesson.clocks as t, i (i)}
						<g
							transform={'translate(' +
								(112 + 228 * (i % 3)) +
								' ' +
								(84 + 208 * Math.floor(i / 3)) +
								')'}
						>
							<circle r="77" fill="white" stroke="currentColor" stroke-width="2" />
							{#each seq(12) as j (j)}
								<text x={61 * Math.sin((j * Math.PI) / 6)} y={5 - 61 * Math.cos((j * Math.PI) / 6)}
									>{j || 12}</text
								>
							{/each}
							<path
								d="M0 0v-46"
								stroke="currentColor"
								stroke-width="3"
								transform={'rotate(' + t * 6 + ')'}
							/>
							<path
								d="M0 0v-32"
								stroke="currentColor"
								stroke-width="6"
								transform={'rotate(' + t / 2 + ')'}
							/>
							<circle r="4" fill="currentColor" />
							<text y="109">{key ? clockTime(t) : '_________'}</text>
						</g>
					{/each}
				{:else if id === 'sheet-points'}
					<g transform="translate(340 340)">
						{#each seq(21) as i (i)}
							{@const d = (i - 10) * 30}
							<path
								d={'M' + d + ' -300v600 M-300 ' + d + 'h600'}
								stroke="currentColor"
								stroke-width={i === 10 ? 2 : 0.5}
							/>
							{#if i % 2 === 0}<text x={d} y="320">{i - 10}</text><text y={d + 5} x="-322"
									>{10 - i}</text
								>{/if}
						{/each}
						{#if key}
							{#each lesson.points as { x, y, label } (label)}
								<circle cx={30 * x} cy={-30 * y} r="5" fill="#006653" />
								<text x={30 * x + 11} y={-30 * y - 9} fill="#006653">{label}</text>
							{/each}
						{/if}
						<text x="316" y="5">x</text><text y="-318">y</text>
					</g>
					{#each lesson.points as { x, y, label }, i (label)}
						<text x={95 + 163 * (i % 4)} y={720 + 58 * Math.floor(i / 4)} font-size="20"
							>{label} ({x}, {y})</text
						>
					{/each}
				{:else if id === 'sheet-cube'}
					<!-- At 170 mm wide the viewBox has four user units per millimetre. -->
					<g
						transform={'translate(' +
							(340 - n * 8) +
							' ' +
							(360 - n * 6) +
							') scale(' +
							n * 4 +
							')'}
					>
						<path
							d="M1 0h1 M0 1h1 M2 1h1l.13 -.18h.74L4 1v1l-.13 .18h-.74L3 2h-1 M1 3h1 M0 2h1"
							fill="none"
							stroke="currentColor"
							stroke-width=".01"
						/>
						<path
							d="M1 0l-.18 .13v.74L1 1 M2 0l.18 .13v.74L2 1 M1 2l-.18 .13v.74L1 3 M2 2l.18 .13v.74L2 3 M0 1l-.18 .13v.74L0 2"
							stroke="currentColor"
							stroke-width=".01"
							fill="none"
						/>
						<path
							d="M1 0v3M2 0v3M3 1v1M0 1v1M1 1h1M1 2h1M3 1h1M3 2h1"
							stroke="currentColor"
							stroke-dasharray=".04 .03"
							stroke-width=".012"
						/>
						{#each [[1.5, 0.5, 1], [0.5, 1.5, 2], [1.5, 1.5, 3], [2.5, 1.5, 5], [3.5, 1.5, 4], [1.5, 2.5, 6]] as face (face[2])}
							<text x={face[0]} y={face[1] + 0.14} font-size=".4">{face[2]}</text>
						{/each}
					</g>
					<text x="340" y="720">Cut solid edges. Fold dashed lines. Glue tabs inside.</text>
				{:else if id === 'sheet-music'}
					{#each seq(n) as row (row)}
						{#each seq(5) as line (line)}
							<path d={'M14 ' + (18 + row * (810 / n) + line * 9) + 'h652'} stroke="currentColor" />
						{/each}
					{/each}
				{:else if id === 'sheet-dots'}
					<defs
						><pattern id="print-dots" width={4 * n} height={4 * n} patternUnits="userSpaceOnUse"
							><circle cx={2 * n} cy={2 * n} r="1.3" fill="currentColor" /></pattern
						></defs
					>
					<rect width="680" height="840" fill="url(#print-dots)" />
				{:else}
					{#each seq(n) as i (i)}
						{@const step = 1640 / n}
						<g
							transform={'translate(' +
								(12 + 335 * (i % 2)) +
								' ' +
								(10 + step * Math.floor(i / 2)) +
								')'}
						>
							<rect width="316" height={step - 85} fill="none" stroke="currentColor" />
							<text x="17" y="22">{i + 1}</text>
							<path d={'M0 ' + (step - 54) + 'h316m-316 28h316'} stroke="currentColor" />
						</g>
					{/each}
				{/if}
			</svg>
		{/if}
	</section>
{/if}

<style>
	.sheet {
		background: white;
		color: #182d3e;
		width: 100%;
		max-width: 170mm;
		margin: 1rem auto;
		box-sizing: border-box;
		padding: 0.5rem;
		border: 1px solid #aaa;
		border-radius: 8px;
	}
	.sheet h2 {
		margin: 0 0 5mm;
		text-align: center;
		font-size: 1.2rem;
	}
	.sheet svg {
		display: block;
		width: 100%;
		height: auto;
		min-height: 1px;
		text-anchor: middle;
		fill: currentColor;
	}
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border: 1px solid;
		height: 25mm;
	}
	.pair strong {
		display: grid;
		place-items: center;
		text-align: center;
		overflow-wrap: anywhere;
		padding: 2mm;
		font-size: clamp(0.76rem, 3vw, 1rem);
	}
	.pair strong + strong {
		border-left: 1px dashed;
	}
	@media print {
		.controls {
			display: none;
		}
		.sheet {
			padding: 0;
			border: 0;
			margin: 0 auto;
			width: 170mm;
			break-inside: avoid;
		}
	}
</style>
