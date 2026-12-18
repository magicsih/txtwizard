<script lang="ts">
	import { resolve } from '$app/paths';
	import AesTool from '../encryption/AesTool.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import FaqList from '$lib/components/FaqList.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import { faqStructuredData, type Faq } from '$lib/utils/faq';

	const questions: Faq = [
		['Which AES modes are supported?', 'This page supports AES-GCM and AES-CBC.'],
		[
			'Do I need the same encoding used during encryption?',
			'Yes. The key, IV, and ciphertext encoding must match the original Base64 or Hex format.'
		],
		['Is the decrypted text sent anywhere?', 'No. Decryption runs locally in the browser.']
	];
</script>

<AesTool code="en" decrypt structuredData={faqStructuredData(questions)} />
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

	<h3>Can AES be decrypted without the key?</h3>
	<p>
		No. Without the exact key there is no practical way to recover the text. A 128-bit key has 2<sup
			>128</sup
		>, about 3.4 × 10<sup>38</sup>, possible values, and trying them all is far beyond any computer.
		Recovery is possible only when the key itself leaks or was made from a weak password that can be
		guessed. If you lost the key, look where the encrypting app keeps it, such as its settings,
		environment variables or a key file. Nothing on this page can recover it.
	</p>

	<h3>Why does AES-GCM decryption fail?</h3>
	<p>
		GCM checks the authentication tag before it returns any text. One wrong byte anywhere makes the
		whole decryption fail instead of returning garbled text. Check these in order:
	</p>
	<ol>
		<li>
			<strong>The tag is included.</strong> This tool expects the 16-byte tag at the end of the ciphertext.
			Some libraries return the tag separately. Append it, 32 Hex characters, to the ciphertext.
		</li>
		<li>
			<strong>The encoding matches.</strong> A Hex string read as Base64, or the reverse, turns into different
			bytes.
		</li>
		<li>
			<strong>The key and IV are the exact values used for encryption.</strong> A GCM IV here is 12 bytes.
		</li>
		<li>
			<strong>The ciphertext is complete.</strong> Copying can drop the last characters or split a line.
		</li>
		<li>
			<strong>No additional authenticated data (AAD) was used.</strong> This tool does not take AAD, so
			data encrypted with it will not decrypt here.
		</li>
	</ol>

	<h3>What happens if the IV is wrong?</h3>
	<p>
		It depends on the mode. With AES-CBC, a wrong IV changes only the first 16 bytes of the result,
		and only in the bits where the two IVs differ. The rest of the text decrypts correctly, because
		CBC combines each decrypted block with the previous ciphertext block and only the first block
		uses the IV. A message shorter than 16 bytes keeps its padding in that first block, so a
		completely different IV usually makes decryption fail instead. With AES-GCM, any wrong IV makes
		decryption fail, because the tag check covers the IV.
	</p>
	<p>
		To see it, encrypt a sentence longer than 16 characters with AES-CBC on the
		<a href={resolve('/encryption', {})}>encryption page</a>. Decrypt it here, then change the first
		character of the IV and decrypt again. Only the first character of the text changes, and the
		rest stays the same. Do the same with AES-GCM and decryption fails.
	</p>

	<h3>Is my ciphertext Base64 or Hex, and which mode was used?</h3>
	<p>
		Hex uses only 0–9 and a–f and always has an even number of characters. Base64 also uses other
		letters, + and /, and often ends with =. The mode cannot be read from the ciphertext itself, but
		the length gives a clue. CBC output is always a multiple of 16 bytes, and GCM output is 16 bytes
		longer than the original text. When in doubt, ask the sender or check the code that encrypted
		it. If the <a href={resolve('/smart-decoder', {})}>Smart Decoder</a> turns your string into readable
		text, it was only encoded, not encrypted.
	</p>

	<FaqList {questions} />
</div>
