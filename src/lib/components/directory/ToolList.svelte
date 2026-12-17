<script lang="ts">
	import { packs, active, type Language } from '$lib/i18n/ui';
	import { t } from 'svelte-i18n';
	import { page } from '$app/stores';
	import { resolve } from '$app/paths';
	import { localizedTool, type Tool } from '$lib/tools/directory';
	import { favorites } from '$lib/tools/library';
	import { trackAnalyticsEvent } from '$lib/utils/analytics';
	import Icon from './Icon.svelte';
	export let items: Tool[];
	export let source: string;
	export let detail = false;
	export let dismiss = () => {};
	// For pages whose address fixes the language.
	export let lang: Language | undefined = undefined;
	export let summaries: Record<string, string> = {};
	$: code = lang ?? $active;
	$: messages = packs[code];
</script>

<div class="tool-list" class:detail>
	{#each items as tool (tool.href)}
		{@const saved = $favorites.includes(tool.href)}
		{@const translated = localizedTool(tool.href, code)}
		{@const name = translated?.title ?? (tool.key ? $t(tool.key) : tool.title)}
		{@const href = translated?.href ?? tool.href}
		<div class="entry">
			<a
				href={resolve(href as import('$app/types').Pathname, {})}
				aria-current={$page.url.pathname === href ? 'page' : undefined}
				on:click={() => {
					dismiss();
					trackAnalyticsEvent('tool_open', { tool_name: tool.href, source });
				}}
				><bdi>{name}</bdi>
				{#if detail}<small dir="auto"
						>{summaries[tool.href] ?? translated?.description ?? tool.description}</small
					>{/if}</a
			>
			<button
				type="button"
				aria-pressed={saved}
				aria-label={(saved ? messages.remove : messages.add) + ' · ' + name}
				on:click={() =>
					favorites.change((paths) =>
						saved ? paths.filter((p) => p !== tool.href) : [tool.href, ...paths]
					)}><Icon name="star" size={18} filled={saved} /></button
			>
		</div>
	{/each}
</div>

<style>
	.tool-list {
		display: grid;
		gap: 4px;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 235px), 1fr));
	}
	.entry {
		display: flex;
		align-items: center;
		min-width: 0;
		border-radius: 10px;
	}
	.entry:hover,
	.entry:focus-within {
		background: var(--wash);
	}
	.entry a {
		color: inherit;
		flex: 1;
		padding: 10px;
		font-size: 0.94rem;
		font-weight: 550;
		overflow-wrap: anywhere;
	}
	.entry a:hover,
	.entry a[aria-current] {
		color: var(--accent);
		text-decoration: underline;
	}
	.entry button {
		color: var(--fg-3);
		width: 42px;
		height: 42px;
		flex: none;
	}
	.entry button[aria-pressed='true'] {
		color: var(--accent);
	}
	.detail {
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
		gap: 14px;
	}
	.detail .entry {
		align-items: flex-start;
		border: 1px solid var(--line);
		padding: 8px;
	}
	small {
		display: block;
		color: var(--fg-2);
		font-weight: 400;
		margin-top: 6px;
		font-size: 0.88rem;
	}
</style>
