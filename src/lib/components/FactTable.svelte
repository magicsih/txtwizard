<script lang="ts">
	export let caption: string;
	export let head: string[];
	export let rows: (string | number)[][];
</script>

<div class="facts" role="region" aria-label={caption}>
	<table>
		<caption>{caption}</caption>
		<thead
			><tr
				>{#each head as cell, i (i)}<th scope="col">{cell}</th>{/each}</tr
			></thead
		>
		<tbody>
			{#each rows as row, r (r)}
				<tr>
					{#each row as cell, i (i)}
						{#if i === 0}<th scope="row">{cell}</th>{:else}<td>{cell}</td>{/if}
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.facts {
		overflow-x: auto;
		margin: 0.75rem 0 1rem;
	}
	table {
		border-collapse: collapse;
		white-space: nowrap;
	}
	caption {
		white-space: normal;
		text-align: start;
		font-weight: bold;
		padding-bottom: 0.4rem;
	}
	th,
	td {
		padding: 0.4rem 0.6rem;
		border-bottom: 1px solid var(--bg-3);
		text-align: end;
	}
	th[scope='row'],
	thead th:first-child {
		text-align: start;
	}
</style>
