<script lang="ts">
	import { resolve } from '$app/paths';
	import SeoHead from '$lib/components/SeoHead.svelte';

	import KeyGenerator from '$lib/components/KeyGenerator.svelte';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import FaqList from '$lib/components/FaqList.svelte';
	import { keyCopy } from '$lib/i18n/keys';
	import { amazonSearch } from '$lib/affiliate';
	import { localePath } from '$lib/tools/language';
	import { faqStructuredData, type Faq } from '$lib/utils/faq';
	import { deriveKeysFromNumericInput } from '$lib/utils/key-generation';

	const copy = keyCopy.en;
	// Computed with the same function as the tool, so the published example always matches it.
	const example = deriveKeysFromNumericInput('1');
	const questions: Faq = [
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
</script>

<SeoHead
	title={copy.title + ' | TxtWizard'}
	description={copy.description}
	path={localePath('en', '/key-generation')}
	structuredData={faqStructuredData(questions)}
/>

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
	<h3>What does a Bitcoin private key look like?</h3>
	<p>
		A private key is a whole number from 1 to about 1.16 × 10<sup>77</sup>. This tool shows the same
		number in three forms. Enter <code>1</code> in the decimal field to see this public example:
	</p>
	<ul class="example">
		<li><strong>Decimal:</strong> <code>{example.privateKeyNumeric}</code></li>
		<li><strong>Hex, as Ethereum shows it:</strong> <code>{example.privateKey}</code></li>
		<li><strong>WIF, as Bitcoin wallets show it:</strong> <code>{example.btcPrivateKey}</code></li>
	</ul>
	<p>Never use this key for funds. Anyone can compute it from the number 1.</p>

	<h3>What is WIF?</h3>
	<p>
		Wallet Import Format (WIF) is how Bitcoin wallets write a private key as text. It adds the
		prefix byte 0x80 for the main network and, for keys used with a compressed public key, the
		suffix 0x01. Then it adds a 4-byte checksum and encodes the result in Base58, so a wallet can
		catch a typing mistake. This tool creates compressed WIF keys, which have 52 characters and
		start with K or L. Older uncompressed WIF keys have 51 characters and start with 5.
	</p>

	<h3>How is an address made from a private key?</h3>
	<p>
		Both networks first compute a public key from the private key on the secp256k1 curve, then hash
		it:
	</p>
	<ul>
		<li>
			<strong>Bitcoin (P2PKH, starts with 1):</strong> the 33-byte compressed public key is hashed
			with SHA-256 and then RIPEMD-160. A version byte 0x00 and a checksum are added, and the result
			is written in Base58. Key 1 gives <code>{example.btcAddress}</code>.
		</li>
		<li>
			<strong>Ethereum:</strong> the 64-byte public key is hashed with Keccak-256, and the last 20
			bytes become the address. The mix of upper and lower case letters is the EIP-55 checksum. Key
			1 gives
			<code>{example.address}</code>.
		</li>
	</ul>
	<p>
		The hashes work in one direction only, so an address does not reveal its private key. Spending
		from an address can reveal its public key, which matters for future quantum computers. The
		<a href={resolve('/crypto/quantum-security-guide', {})}>Quantum Security Guide</a> explains when that
		happens.
	</p>

	<h3>Can I convert a wallet address to a private key?</h3>
	<p>
		No. An address is the result of one-way hash functions, so no calculation turns it back into a
		private key. A site that offers this conversion, or asks for a fee to recover a key from an
		address, cannot do what it promises. This tool only works in the other direction: it starts from
		a private key and shows its addresses.
	</p>

	<h3>Is there a private key generator that finds wallets with a balance?</h3>
	<p>
		Not in practice. Trying a trillion keys every second since the beginning of the universe would
		cover about 1 in 10<sup>47</sup> of the valid keys. Programs advertised this way cannot work as promised
		and may contain malware. This tool does not check balances.
	</p>

	<h3>Can two people generate the same private key?</h3>
	<p>
		Not by chance. There are about 1.16 × 10<sup>77</sup> valid keys, and this tool draws each key from
		the browser's cryptographic random number generator, so two random keys practically never match. The
		real risk is a key that a person chooses. Small numbers such as 1, 2 or 1000, dates and phrases are
		easy to guess, and anyone who tries the same number gets the same key and can take any coins sent
		to its addresses.
	</p>

	<h3>Is it safe to generate a private key online?</h3>
	<p>
		Treat keys from any web page as test keys. This page creates keys in your browser and does not
		send them anywhere, but you cannot easily check every script a page loads, and a key shown on a
		screen can leak through screenshots, clipboard history or browser extensions. For real funds,
		create and keep keys in a hardware wallet or offline wallet software.
	</p>

	<FaqList {questions} />
</div>

<style>
	.description code {
		overflow-wrap: anywhere;
	}
</style>
