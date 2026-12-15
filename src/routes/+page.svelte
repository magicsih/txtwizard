<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';

	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import './+page.css';

	import { resolve } from '$app/paths';
	import { categories, fromPaths, popular, tools } from '$lib/tools/directory';
	import { recent } from '$lib/tools/library';
	import Search from '$lib/components/directory/Search.svelte';
	import Icon from '$lib/components/directory/Icon.svelte';
	import ToolList from '$lib/components/directory/ToolList.svelte';
	let query = '';
	const homeDescription =
		'Free browser tools for developers, images, PDF files, calculations, printables and daily puzzles.';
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
		<h1>Free tools for <span>everyday tasks</span></h1>
		<p>Run {tools.length} tools in your browser. No uploads or sign-up.</p>
	</div>
	<Search bind:query />
	{#if !query.trim()}
		{#if $recent.length}
			<div class="heading">
				<h2>Recently opened</h2>
				<button on:click={() => recent.change(() => [])}>Clear history</button>
			</div>
			<ToolList items={fromPaths($recent)} source="recent" />
		{/if}
		<h2>Explore categories</h2>
		<div class="tiles">
			{#each categories as c (c.id)}
				<a class="tile" href={resolve('/[category]', { category: c.id })}>
					<div class="row">
						<span><Icon name={c.id} size={25} /></span><strong>{c.name}</strong><small
							>{c.groups.flatMap((g) => g.tools).length}</small
						><Icon name="arrow" size={18} />
					</div>
					<p>{c.description}</p></a
				>
			{/each}
		</div>
	{/if}
	<AdUnit placement="homeInline" />
	<h2>Popular tools</h2>
	<ToolList items={popular} source="popular" detail />
	<details>
		<summary>Browse all {tools.length} tools</summary>
		{#each categories as c (c.id)}
			<h2>{c.name}</h2>
			<ToolList items={c.groups.flatMap((g) => g.tools)} source="all" />
		{/each}
	</details>
	<AdUnit placement="homeFooter" />

	<AffiliateBox
		heading="Sharpen your security and dev skills"
		intro="Every TxtWizard tool runs entirely in your browser. To go deeper on the security and encoding topics these tools touch, start here:"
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
