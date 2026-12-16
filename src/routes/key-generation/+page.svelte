<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
	import KeyGenerator from '$lib/components/KeyGenerator.svelte';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import { keyCopy } from '$lib/i18n/keys';
	import { amazonSearch } from '$lib/affiliate';
	import { localePath } from '$lib/tools/language';

	const copy = keyCopy.en;
	const questions = [
		['Where are the keys generated?', 'Key generation runs locally in your browser.'],
		[
			'What number can I enter?',
			'Use a test integer in the displayed range to derive both addresses. Never paste a private key from an existing wallet.'
		],
		[
			'Can I use the generated keys for real funds?',
			'No. These keys are for learning and testing. Do not send funds to the displayed addresses.'
		]
	];
	const faqStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: questions.map(([name, text]) => ({
			'@type': 'Question',
			name,
			acceptedAnswer: { '@type': 'Answer', text }
		}))
	};
</script>

<SeoHead
	title={copy.title + ' | TxtWizard'}
	description={copy.description}
	path={localePath('en', '/key-generation')}
	structuredData={faqStructuredData}
/>
<ToolLanguages code="en" path="/key-generation" />
<KeyGenerator lang="en" />

<AffiliateBox
	heading="Storing real crypto? Use a hardware wallet"
	intro="This generator is for testing. A hardware wallet can generate and store your private keys offline."
	items={[
		{
			label: 'Ledger hardware wallets',
			url: amazonSearch('Ledger hardware wallet'),
			note: 'offline key storage'
		},
		{
			label: 'Trezor hardware wallets',
			url: amazonSearch('Trezor hardware wallet'),
			note: 'open-source firmware'
		}
	]}
/>

<RelatedTools tool="key-generation" heading="Next steps with your key pair" />

<div class="description">
	<h3>Output formats</h3>
	<ol>
		<li>
			<strong>Private Keys (HEX & WIF):</strong> Ethereum Private Key in HEX format, Bitcoin Private Key
			in WIF format.
		</li>
		<li>
			<strong>Bitcoin Address:</strong> Derived by first taking the SHA-256 hash of the public key, followed
			by the RIPEMD-160 hash, and then Base58Check encoded.
		</li>
		<li>
			<strong>Ethereum Address:</strong> Derived by taking the Keccak-256 hash of the public key and using
			the last 20 bytes.
		</li>
	</ol>

	<h3>Frequently asked questions</h3>
	<dl>
		{#each questions as [question, answer] (question)}
			<dt>{question}</dt>
			<dd>{answer}</dd>
		{/each}
	</dl>
</div>
