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
				name: 'Do I need the same encoding used during encryption?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'Yes. The key, IV, and ciphertext encoding must match the original Base64 or Hex format.'
				}
			},
			{
				'@type': 'Question',
				name: 'Is the decrypted text sent anywhere?',
				acceptedAnswer: {
					'@type': 'Answer',
					text: 'No. Decryption runs locally in the browser.'
				}
			}
		]
	};
</script>

<AesTool code="en" decrypt structuredData={faqStructuredData} />
<AffiliateBox
	heading="Learning how encryption works?"
	intro="This tool decrypts AES ciphertext in your browser. To go from experimenting with crypto to securing real data, these are a solid next step:"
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

<RelatedTools tool="decryption" heading="Next steps with your plaintext" />

<div class="description">
	<h3>What is Decryption?</h3>
	<p>
		Decryption is the process of converting encrypted or encoded data back into its original form so
		it can be understood. Using cryptographic keys, decryption tools ensure that only authorized
		users can access the original message. This decryption tool allows you to decrypt AES-encrypted
		data back into plain text using AES-GCM or AES-CBC algorithms.
	</p>

	<h3>How to Use the Decryption Tool</h3>
	<ol>
		<li>
			Select the appropriate decryption algorithm (AES-GCM or AES-CBC) that matches the encryption
			method used.
		</li>
		<li>
			Enter the key and initialization vector (IV) that were used during encryption in the
			respective fields.
		</li>
		<li>Paste the encrypted text into the "Encrypted Text" box.</li>
		<li>
			Click the "DECRYPT" button to reveal the original plain text in the "Decrypted Text" field.
		</li>
	</ol>

	<h3>Why Use AES Decryption?</h3>
	<p>
		Decryption ensures that encrypted data is accessible only to authorized individuals who possess
		the correct key and IV. AES decryption is widely trusted in industries like finance, healthcare,
		and government to securely decode sensitive information. This tool allows you to quickly decrypt
		AES-encrypted messages back to their original form.
	</p>

	<h3>Frequently Asked Questions</h3>
	<dl>
		<dt>Which AES modes are supported?</dt>
		<dd>This page supports AES-GCM and AES-CBC.</dd>
		<dt>Do I need the same encoding used during encryption?</dt>
		<dd>Yes. The key, IV, and ciphertext encoding must match the original Base64 or Hex format.</dd>
		<dt>Is the decrypted text sent anywhere?</dt>
		<dd>No. Decryption runs locally in the browser.</dd>
	</dl>
</div>
