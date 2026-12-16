<script lang="ts">
	import AesTool from '../encryption/AesTool.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import { amazonSearch } from '$lib/affiliate';
	const faqStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: [
			{
				'@type': 'Question',
				name: 'Which AES modes are supported?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'This page supports AES-GCM and AES-CBC.'
				}
			},
			{
				'@type': 'Question',
				name: 'Can I generate a random key and IV here?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'Yes. You can generate random AES keys and IVs directly in the browser.'
				}
			},
			{
				'@type': 'Question',
				name: 'Is the plaintext uploaded anywhere?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'No. Encryption runs locally in the browser.'
				}
			}
		]
	};
</script>

<AesTool code="en" structuredData={faqStructuredData} />
<AffiliateBox
	heading="Serious about protecting real data?"
	intro="This tool encrypts text locally in your browser — perfect for learning AES. To secure actual accounts and secrets, a hardware security key adds phishing-resistant protection:"
	items={[
		{
			label: 'YubiKey security keys',
			url: amazonSearch('YubiKey security key'),
			note: 'hardware 2FA'
		},
		{
			label: 'Applied cryptography books',
			url: amazonSearch('applied cryptography book'),
			note: 'learn the fundamentals'
		}
	]}
/>

<RelatedTools tool="encryption" heading="Next steps with your ciphertext" />

<div class="description">
	<h3>Check an AES-GCM result with a test vector</h3>
	<p>
		Select Hex and AES/GCM. For this public example only, enter 32 zeroes as the key, 24 zeroes as
		the IV and <code>Hello</code> as the text. The five encrypted bytes are <code>4bedb6a20f</code>.
		The following 16 bytes are the authentication tag <code>a5df9741b005610d175dafb327bfe78c</code>.
		Paste both parts together when decrypting here.
	</p>
	<p>
		Never use this example key for private data. Use a fresh IV for every encryption under the same
		key.
	</p>

	<h3>What is Encryption?</h3>
	<p>
		Encryption is a process of converting plain text into a coded format that can only be deciphered
		by authorized parties. It ensures the confidentiality and security of your data by using
		cryptographic algorithms such as AES-GCM and AES-CBC. This tool allows you to easily encrypt
		sensitive information using various encryption methods, ensuring that your data remains secure.
	</p>

	<h3>How to Use the Encryption Tool</h3>
	<ol>
		<li>Select an encryption algorithm (AES-GCM or AES-CBC) from the dropdown menu.</li>
		<li>Enter or generate a random key and initialization vector (IV) in the provided fields.</li>
		<li>Input the plain text (message) you want to encrypt in the "Plain Text" box.</li>
		<li>
			Click the "ENCRYPT" button to get the encrypted output, which will be displayed in the
			"Encrypted Text" field.
		</li>
		<li>Copy the encrypted text and use it in your secure applications or communications.</li>
	</ol>

	<h3>Why Use AES Encryption?</h3>
	<p>
		AES (Advanced Encryption Standard) is one of the most secure encryption standards available
		today. It is widely used across industries, including banking and government, to protect
		sensitive data. With options like AES-GCM and AES-CBC, this tool provides flexibility in
		choosing the best encryption mode for your needs.
	</p>

	<h3>Frequently Asked Questions</h3>
	<dl>
		<dt>Which AES modes are supported?</dt>
		<dd>This page supports AES-GCM and AES-CBC.</dd>
		<dt>Can I generate a random key and IV here?</dt>
		<dd>Yes. You can generate random AES keys and IVs directly in the browser.</dd>
		<dt>Is the plaintext uploaded anywhere?</dt>
		<dd>No. Encryption runs locally in the browser.</dd>
	</dl>
</div>
