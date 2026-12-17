<script lang="ts">
	import { packs, active, languages, choose, categoryName, total } from '$lib/i18n/ui';
	import { groupName } from '$lib/crypto/catalog';
	import { locale } from 'svelte-i18n';
	import { page } from '$app/stores';
	import { onMount, tick } from 'svelte';
	import { categoryPath, edition, localePath } from '$lib/tools/language';
	import { goto, afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { categories, fromPaths, canonical, popular, type Category } from '$lib/tools/directory';
	import { favorites, recent, visit } from '$lib/tools/library';
	import Search from './Search.svelte';
	import ToolList from './ToolList.svelte';
	import Icon from './Icon.svelte';
	$: selectedLanguage = edition($page.url.pathname)?.code ?? $active;
	$: messages = packs[selectedLanguage];
	let dialog: HTMLDialogElement;
	let search: Search;
	let mode: 'Search' | 'Menu' | 'Favorites' | 'Category' | undefined;
	let selected: Category | undefined;
	let query = '';
	let current = '';
	function close() {
		dialog.close();
	}
	async function open(next: NonNullable<typeof mode>, category?: Category) {
		mode = next;
		selected = category;
		query = '';
		await tick();
		if (!dialog.open) dialog.showModal();
		dialog.scrollTop = 0;
		if (next === 'Search') search.focus();
	}
	function shortcut(e: KeyboardEvent) {
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			open('Search');
		}
	}
	function load() {
		favorites.load();
		recent.load();
	}
	let ready = false;
	onMount(() => {
		load();
		ready = true;
	});
	afterNavigate(({ to }) => {
		close();
		current = canonical(to?.url.pathname ?? '') ?? '';
		if (current) visit(current);
	});
</script>

<svelte:window on:keydown={shortcut} on:storage={load} />
<nav class="directory" aria-label="Main">
	<a class="brand" href={resolve('/', {})}><span><Icon name="wand" size={23} /></span>TxtWizard</a>
	<div class="wide">
		{#each categories.slice(0, 3) as c (c.id)}
			<button on:click={() => open('Category', c)} aria-haspopup="dialog"
				>{categoryName(messages, c.id)}<Icon name="down" size={13} /></button
			>
		{/each}
		<button on:click={() => open('Menu')} aria-haspopup="dialog"
			>{messages.explore}<Icon name="down" size={13} /></button
		>
	</div>
	<label class="locale"
		><Icon name="globe" size={18} /><bdi>{selectedLanguage.toUpperCase()}</bdi>
		<select
			disabled={!ready}
			aria-label={messages.language}
			value={selectedLanguage}
			on:change={(e) => {
				choose(e.currentTarget.value);
				const currentPage = edition($page.url.pathname);
				if (currentPage) {
					void goto(
						resolve(localePath($active, currentPage.path) as import('$app/types').Pathname, {})
					);
				} else void locale.set($active);
			}}
		>
			{#each Object.entries(languages) as [code, name] (code)}<option value={code} lang={code}
					>{name}</option
				>{/each}
		</select></label
	>
	<button aria-label={messages.search} title={messages.search} on:click={() => open('Search')}
		><Icon name="search" /></button
	>
	<button
		aria-label={messages.favorites}
		title={messages.favorites}
		on:click={() => open('Favorites')}><Icon name="star" filled={$favorites.length > 0} /></button
	>
	<button class="mobile" aria-label={messages.menu} on:click={() => open('Menu')}
		><Icon name="menu" /></button
	>
</nav>
<dialog
	class="directory"
	bind:this={dialog}
	class:expanded={mode === 'Category' && (selected?.groups.length ?? 0) > 2}
	on:close={() => {
		// A queued close event may arrive after the next shortcut reopened the dialog.
		if (dialog.open) return;
		mode = undefined;
		query = '';
		selected = undefined;
	}}
	aria-labelledby="directory-title"
	on:pointerdown={(e) => {
		if (e.target === dialog) close();
	}}
>
	{#if mode}<div class="panel">
			<div class="bar">
				<h2 id="directory-title">
					{mode === 'Menu'
						? messages.menu
						: selected
							? categoryName(messages, selected.id)
							: mode === 'Search'
								? messages.search
								: messages.favorites}
				</h2>
				<button aria-label={messages.close} on:click={close}><Icon name="close" /></button>
			</div>
			{#if mode === 'Search' || mode === 'Menu'}
				<Search bind:this={search} bind:query dismiss={close} />
			{/if}
			{#if !query.trim()}
				{#if mode === 'Favorites'}
					{#if current && !$favorites.includes(current)}
						<h3>{messages.current}</h3>
						<ToolList items={fromPaths([current])} source="current" dismiss={close} />
					{/if}
					{#if $favorites.length}
						<h3>{messages.saved}</h3>
						<ToolList items={fromPaths($favorites)} source="favorites" dismiss={close} />
					{:else}<p>{messages.empty}</p>{/if}
				{:else if mode === 'Search'}
					<h3>{messages.popular}</h3>
					<ToolList items={popular} source="suggestions" dismiss={close} />
				{:else}
					{#each categories as c (c.id)}
						{#if mode === 'Menu'}
							<button
								class="section"
								aria-expanded={selected === c}
								on:click={() => (selected = selected === c ? undefined : c)}
								><Icon name={c.id} />{categoryName(messages, c.id)}<Icon
									name="down"
									size={15}
								/></button
							>
						{/if}
						{#if selected === c}
							<a
								class="all"
								href={resolve(
									categoryPath(c.id, selectedLanguage) as import('$app/types').Pathname,
									{}
								)}
								on:click={close}
								>{total(messages.all, c.groups.flatMap((g) => g.tools).length, $active)}
								<Icon name="arrow" size={16} /></a
							>
							<div class="groups">
								{#each c.groups as group (group.name)}
									<section>
										<h3>{groupName(group.name, selectedLanguage)}</h3>
										<ToolList items={group.tools} source="menu" dismiss={close} />
									</section>
								{/each}
							</div>
						{/if}
					{/each}
				{/if}
			{/if}
		</div>
	{/if}
</dialog>

<style>
	nav.directory {
		display: flex;
		align-items: center;
		gap: 4px;
		max-width: 1200px;
		margin: 0 auto 1rem;
		padding: 0 0 14px;
		border-bottom: 1px solid var(--line);
	}
	.brand,
	.brand span,
	.wide,
	.all {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.brand {
		font-size: 1.22rem;
		letter-spacing: -0.04em;
		font-weight: 750;
		color: inherit;
		margin-inline-end: auto;
	}
	.brand span {
		color: white;
		background: #087461;
		padding: 7px;
		border-radius: 11px;
	}
	.wide {
		margin-inline-end: auto;
		gap: 0;
	}
	.wide button {
		font-size: 0.9rem;
	}
	nav .mobile {
		display: none;
	}
	dialog {
		margin: 5vh auto auto;
		width: min(760px, 94vw);
		max-width: none;
		max-height: 88dvh;
		padding: 0;
		border: 0;
		border-radius: 20px;
		background: var(--bg-1);
		color: var(--fg-1);
		overscroll-behavior: contain;
	}
	dialog::backdrop {
		background: #071e2c66;
	}
	.panel {
		padding: clamp(12px, 3vw, 28px);
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 14px;
	}
	.bar h2 {
		margin: 0;
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
		gap: 0 20px;
	}
	.groups :global(.tool-list) {
		grid-template-columns: 1fr;
	}
	h3 {
		font-size: 0.9rem;
		font-weight: 650;
		color: var(--accent);
		margin: 24px 10px 8px !important;
	}
	.section {
		width: 100%;
		justify-content: space-between;
		margin-top: 8px;
	}
	.all {
		margin: 12px 8px;
		color: var(--accent);
		font-weight: 600;
	}
	.all:hover {
		text-decoration: underline;
	}
	@media (max-width: 1150px) {
		.wide {
			display: none;
		}
		nav .mobile {
			display: flex;
		}
	}
	@media (max-width: 400px) {
		.brand {
			font-size: 1rem;
		}
		nav.directory {
			gap: 0;
		}
	}
	@media print {
		nav.directory,
		dialog {
			display: none;
		}
	}
	dialog.expanded {
		width: min(1240px, 96vw);
	}
	.expanded .groups {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
	@media (max-width: 1150px) {
		.expanded .groups {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 600px) {
		.expanded .groups {
			grid-template-columns: 1fr;
		}
	}
	.locale {
		margin: 0;
		position: relative;
		display: flex;
		gap: 4px;
		align-items: center;
		justify-content: center;
		min-height: 42px;
		min-width: 44px;
		font-size: 0.82rem;
		font-weight: 650;
	}
	.locale select {
		position: absolute;
		inset: 0;
		width: 100%;
		opacity: 0;
		cursor: pointer;
	}
	.locale:focus-within {
		outline: 2px solid var(--accent);
		border-radius: 8px;
	}
	@media (max-width: 480px) {
		.brand {
			font-size: 1rem;
		}
		.brand span {
			padding: 4px;
		}
		.locale :global(svg) {
			display: none;
		}
	}
	@media (max-width: 338px) {
		.brand span {
			display: none;
		}
	}
</style>
