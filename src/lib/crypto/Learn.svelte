<script lang="ts">
	import type { Language } from '../i18n/ui';
	import lessons from './lessons.json';
	export let guide: boolean;
	export let lang: Language;
	const bitcoin = 'https://bips.dev/';
	const nist = 'https://csrc.nist.gov/pubs/fips/';
	const topics = [
		{
			key: 'btc',
			name: 'Bitcoin',
			links: [
				['BIP 141', bitcoin + '141/'],
				['BIP 341', bitcoin + '341/']
			]
		},
		{
			key: 'eth',
			name: 'Ethereum',
			links: [
				['Ethereum.org', 'https://ethereum.org/roadmap/security/quantum-resistance/'],
				['EIP-7702', 'https://eips.ethereum.org/EIPS/eip-7702']
			]
		},
		{ key: 'bip', name: 'BIP 360', links: [['BIP 360', bitcoin + '360/']] }
	] as const;
	const methods = [
		{
			key: 'classical',
			name: 'secp256k1 · ECDSA / Schnorr',
			links: [
				['BIP 340', bitcoin + '340/'],
				['Ethereum.org', 'https://ethereum.org/en/developers/docs/accounts/']
			]
		},
		{ key: 'lattice', name: 'ML-DSA', links: [['FIPS 204', nist + '204/final']] },
		{ key: 'hash', name: 'SLH-DSA', links: [['FIPS 205', nist + '205/final']] },
		{ key: 'kem', name: 'ML-KEM', links: [['FIPS 203', nist + '203/final']] }
	] as const;
	$: text = lessons[lang];
</script>

<div class="topics" class:compare={!guide}>
	{#each guide ? topics : methods as topic, i (topic.key)}
		<details class="paper" open={i === 0 || !guide} data-topic={topic.key}>
			<summary><bdi>{topic.name}</bdi></summary>
			<p>{text[topic.key]}</p>
			<div class="refs">
				{#each topic.links as [label, url] (url)}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={url} rel="noreferrer" dir="ltr">{label} ↗</a>
				{/each}
			</div>
		</details>
	{/each}
</div>
<aside>{text.protect}</aside>

<style>
	.topics {
		display: grid;
		gap: 0.85rem;
		margin-block: 1.4rem;
		align-items: start;
	}
	.compare {
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
	}
	.topics details {
		margin: 0;
		min-width: 0;
		padding-block: 0.85rem;
	}
	summary {
		cursor: pointer;
		font-size: 1.13rem;
		font-weight: 650;
		padding-block: 0.55rem;
	}
	summary::marker {
		color: var(--link);
	}
	p,
	aside {
		line-height: 1.65;
	}
	.refs {
		display: flex;
		gap: 1.25rem;
		flex-wrap: wrap;
	}
	a {
		color: var(--link);
		padding-block: 0.5rem;
	}
	aside {
		border-inline-start: 3px solid var(--link);
		padding-inline: 1rem;
	}
</style>
