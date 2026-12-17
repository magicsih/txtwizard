<script lang="ts">
	import { groupName } from '$lib/crypto/catalog';
	import { ui, active, total, categoryName } from '$lib/i18n/ui';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';

	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import './+page.css';

	import { resolve } from '$app/paths';
	import { categories, fromPaths, popular, tools } from '$lib/tools/directory';
	import { recent } from '$lib/tools/library';
	import { categoryPath } from '$lib/tools/language';
	import Search from '$lib/components/directory/Search.svelte';
	import Icon from '$lib/components/directory/Icon.svelte';
	import ToolList from '$lib/components/directory/ToolList.svelte';
	let query = '';
	const homeDescription =
		'Free browser tools for developers, images, PDFs, crypto addresses, calculations, printables and daily puzzles.';
	const homeStructuredData = [
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'TxtWizard',
			url: 'https://www.txtwizard.net/',
			description: homeDescription
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'TxtWizard',
			url: 'https://www.txtwizard.net/',
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'Any',
			browserRequirements: 'Requires a modern web browser',
			description: homeDescription,
			offers: {
				'@type': 'Offer',
				price: '0',
				priceCurrency: 'USD'
			}
		}
	];
</script>

<SeoHead
	title="TxtWizard | Free Online Tools, Calculators and Puzzles"
	description={homeDescription}
	structuredData={homeStructuredData}
/>

<main class="directory">
	<div class="intro">
		<h1>{$ui.intro} <span>{$ui.accent}</span></h1>
		<p>{total($ui.summary, tools.length, $active)}</p>
	</div>
	<Search bind:query />
	{#if !query.trim()}
		{#if $recent.length}
			<div class="heading">
				<h2>{$ui.recent}</h2>
				<button on:click={() => recent.change(() => [])}>{$ui.clearHistory}</button>
			</div>
			<ToolList items={fromPaths($recent)} source="recent" />
		{/if}
	{/if}
	<section class="popular">
		<h2>{$ui.popular}</h2>
		<ToolList items={popular} source="popular" detail />
	</section>
	<div class="home-inline"><AdUnit placement="homeInline" /></div>
	{#if !query.trim()}
		<h2>{$ui.explore}</h2>
		<div class="tiles">
			{#each categories as c (c.id)}
				<a
					class="tile"
					href={resolve(categoryPath(c.id, $active) as import('$app/types').Pathname, {})}
				>
					<div class="row">
						<span><Icon name={c.id} size={25} /></span><strong>{categoryName($ui, c.id)}</strong
						><small>{c.groups.flatMap((g) => g.tools).length}</small><Icon name="arrow" size={18} />
					</div>
					<p lang={c.id === 'crypto' ? $active : 'en'} dir="auto">
						{$active === 'en'
							? c.description
							: c.id === 'crypto'
								? c.groups.map((g) => groupName(g.name, $active)).join(' · ')
								: c.groups
										.flatMap((g) => g.tools)
										.slice(0, 3)
										.map((t) => t.title)
										.join(' · ')}
					</p></a
				>
			{/each}
		</div>
	{/if}
	<details>
		<summary>{total($ui.all, tools.length, $active)}</summary>
		{#each categories as c (c.id)}
			<h2>{categoryName($ui, c.id)}</h2>
			<ToolList items={c.groups.flatMap((g) => g.tools)} source="all" />
		{/each}
	</details>
	<AdUnit placement="homeFooter" />

	<AffiliateBox
		heading="Sharpen your security and dev skills"
		intro="Explore the security and encoding topics behind these tools with these resources."
		items={[
			{
				label: 'Applied cryptography books',
				url: amazonSearch('applied cryptography book'),
				note: 'security fundamentals'
			},
			{
				label: 'YubiKey security keys',
				url: amazonSearch('YubiKey security key'),
				note: 'hardware 2FA'
			}
		]}
	/>
</main>
