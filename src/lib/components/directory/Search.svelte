<script lang="ts">
	import { t } from 'svelte-i18n';
	import { search, tools } from '$lib/tools/directory';
	import Icon from './Icon.svelte';
	import ToolList from './ToolList.svelte';
	export let query = '';
	export let dismiss = () => {};
	let input: HTMLInputElement;
	export function focus() {
		input.focus();
	}
	$: matches = query.trim() ? search(query, $t) : [];
</script>

<div class="field">
	<Icon name="search" size={23} />
	<input
		type="search"
		aria-label="Search tools"
		placeholder={'Search ' + tools.length + ' tools…'}
		bind:this={input}
		bind:value={query}
		autocomplete="off"
		on:keydown={(e) => {
			if (e.key === 'Escape' && query) {
				e.preventDefault();
				dismiss();
				query = '';
			}
		}}
	/>
	{#if query}<button
			aria-label="Clear search"
			on:click={() => {
				query = '';
				focus();
			}}><Icon name="close" /></button
		>{:else}<kbd>Ctrl / ⌘ K</kbd>{/if}
</div>
{#if query.trim()}
	<h2 aria-live="polite">
		{matches.length
			? matches.length + ' ' + (matches.length === 1 ? 'result' : 'results')
			: 'No tools found. Try another keyword.'}
	</h2>
	<ToolList items={matches} source="search" {dismiss} />
{/if}

<style>
	.field {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 6px 16px;
		max-width: 620px;
		margin: 0 auto;
		border: 1px solid var(--line);
		border-radius: 16px;
		background: var(--bg-1);
		color: var(--accent);
		box-shadow: 0 5px 22px #123c3210;
	}
	.field:focus-within {
		outline: 2px solid var(--accent);
	}
	.field input {
		border: none;
		outline: none;
		flex: 1;
		width: 0;
		padding: 0;
		font-size: 1.08rem;
		min-height: 44px;
		background: transparent;
	}
	input::-webkit-search-cancel-button {
		display: none;
	}
	kbd {
		color: var(--fg-2);
		font: 500 0.78rem var(--font);
		border: 1px solid var(--line);
		padding: 3px 7px;
		border-radius: 6px;
	}
	@media (max-width: 600px) {
		kbd {
			display: none;
		}
	}
</style>
