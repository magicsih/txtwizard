<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AdUnit from '$lib/components/AdUnit.svelte';
	import { t } from 'svelte-i18n';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import './+page.css';
	import { calculators } from '$lib/tools/business';
	import { developers, images, pdfTools, finance, printable, daily } from '$lib/tools/catalog';
	let query = '';
	$: search = query.trim().toLowerCase();

	type ToolItem = {
		href: string;
		titleKey: string;
		descriptionKey: string;
		titleSuffix?: string;
	};

	type ToolGroup = {
		title: string;
		tools: ToolItem[];
	};

	const featuredTools = [
		{
			href: '/compression',
			titleKey: 'compression',
			descriptionKey: 'compression-intro',
			kicker: 'Top Traffic'
		},
		{
			href: '/key-generation',
			titleKey: 'keygen',
			descriptionKey: 'keygen-intro',
			kicker: 'High Intent'
		},
		{
			href: '/decryption',
			titleKey: 'decryption',
			descriptionKey: 'decryption-intro',
			kicker: 'Security'
		}
	] as const;

	const toolGroups: ToolGroup[] = [
		{
			title: 'Security',
			tools: [
				{ href: '/jwt', titleKey: 'jwt', descriptionKey: 'jwt-intro' },
				{ href: '/encryption', titleKey: 'encryption', descriptionKey: 'encryption-intro' },
				{ href: '/decryption', titleKey: 'decryption', descriptionKey: 'decryption-intro' },
				{ href: '/hashing', titleKey: 'hashing', descriptionKey: 'hashing-intro' },
				{ href: '/key-generation', titleKey: 'keygen', descriptionKey: 'keygen-intro' },
				{
					href: '/password-generator',
					titleKey: 'password-generator',
					descriptionKey: 'generate-password'
				}
			]
		},
		{
			title: 'Text',
			tools: [
				{
					href: '/smart-decoder',
					titleKey: 'smart-decoder',
					descriptionKey: 'decoder-intro',
					titleSuffix: ''
				},
				{
					href: '/encoding-decoding',
					titleKey: 'encoding',
					descriptionKey: 'encoding-intro',
					titleSuffix: ' & Decoding'
				},
				{ href: '/comparison', titleKey: 'comparison', descriptionKey: 'text-comparison' },
				{ href: '/analyzer', titleKey: 'analyzer', descriptionKey: 'input-text' },
				{
					href: '/date-calculator',
					titleKey: 'date-calculator',
					descriptionKey: 'date_difference'
				},
				{ href: '/timestamp', titleKey: 'timestamp-tool', descriptionKey: 'timestamp-intro' }
			]
		},
		{
			title: 'Developer',
			tools: [
				{ href: '/json', titleKey: 'json-tool', descriptionKey: 'json-intro' },
				{ href: '/regex', titleKey: 'regex-tool', descriptionKey: 'regex-intro' },
				{ href: '/minifier', titleKey: 'code-minifier', descriptionKey: 'code-minifier-intro' }
			]
		},
		{
			title: 'Utilities',
			tools: [
				{ href: '/compression', titleKey: 'compression', descriptionKey: 'compression-intro' },
				{ href: '/qrcode', titleKey: 'qr-code-gen', descriptionKey: 'qr-code-intro' }
			]
		}
	];

	const homeDescription =
		'Browser-based tools for encryption, decryption, compression, hashing, QR code generation, and text utilities.';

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
	title="TxtWizard | Browser-Based Text and Security Tools"
	description={homeDescription}
	structuredData={homeStructuredData}
/>

<main>
	<section class="hero">
		<div class="hero-copy">
			<p class="eyebrow">Browser-Only Utilities</p>
			<h1>{$t('welcome-to-txtwizard')}</h1>
			<p class="hero-text">
				{$t('txtwizard-intro')}
			</p>
			<div class="hero-actions">
				<a class="primary-action" href="/compression">{$t('compression')} {$t('tool')}</a>
				<a class="secondary-action" href="/key-generation">{$t('keygen')} {$t('tool')}</a>
			</div>
		</div>

		<div class="hero-panel">
			<p class="panel-label">Most Used</p>
			<div class="hero-stack">
				{#each featuredTools as tool}
					<a class="hero-card" href={tool.href}>
						<span class="kicker">{tool.kicker}</span>
						<strong>{$t(tool.titleKey)} {$t('tool')}</strong>
						<span>{$t(tool.descriptionKey)}</span>
					</a>
				{/each}
			</div>
		</div>
	</section>

	<AdUnit placement="homeInline" />

	<section class="tool-groups">
		<h2>{$t('our-tools')}</h2>

		<label for="find">Find a tool</label>
		<input
			id="find"
			type="search"
			bind:value={query}
			placeholder="Search by name or task"
			style="display:block;width:100%;box-sizing:border-box;padding:1rem;margin:0.5rem 0 1rem;border-radius:0.6rem;border:1px solid var(--bg-3);font:inherit"
		/>
		{#each [{ name: 'Developer tools', tools: developers }, { name: 'Image tools', tools: images }, { name: 'Business calculators', tools: calculators }, { name: 'PDF tools', tools: pdfTools }, { name: 'Finance', tools: finance }, { name: 'Printables', tools: printable }, { name: 'Daily puzzles', tools: daily }] as category (category.name)}
			{@const found = category.tools.filter((d) =>
				(d.title + ' ' + d.description).toLowerCase().includes(search)
			)}
			{#if found.length}
				<div class="group">
					<div class="group-header"><h3>{category.name}</h3></div>
					<div class="tool-grid">
						{#each found as item (item.href)}
							<a class="tool-card" href={item.href}
								><strong>{item.title}</strong>
								<p>{item.description}</p></a
							>
						{/each}
					</div>
				</div>
			{/if}{/each}
		{#each toolGroups as group}
			{@const matches = group.tools.filter((tool) =>
				[tool.href, $t(tool.titleKey), $t(tool.descriptionKey)]
					.join(' ')
					.toLowerCase()
					.includes(search)
			)}
			{#if matches.length}
				<div class="group">
					<div class="group-header">
						<h3>{group.title}</h3>
					</div>
					<div class="tool-grid">
						{#each matches as tool}
							<a class="tool-card" href={tool.href}>
								<div class="tool-card-top">
									<strong>
										{$t(tool.titleKey)}{tool.titleSuffix ?? ` ${$t('tool')}`}
									</strong>
								</div>
								<p>{$t(tool.descriptionKey)}</p>
							</a>
						{/each}
					</div>
				</div>
			{/if}
		{/each}
	</section>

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
