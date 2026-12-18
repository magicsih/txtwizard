<script lang="ts">
	import { resolve } from '$app/paths';
	import AesTool from '../encryption/AesTool.svelte';
	import RelatedTools from '$lib/components/RelatedTools.svelte';
	import AffiliateBox from '$lib/components/AffiliateBox.svelte';
	import FactTable from '$lib/components/FactTable.svelte';
	import FaqList from '$lib/components/FaqList.svelte';
	import { amazonSearch } from '$lib/affiliate';
	import { faqStructuredData, type Faq } from '$lib/utils/faq';
	import { exampleLengths, keyLengths } from './lengths';

	const questions: Faq = [
		['Which AES modes are supported?', 'This page supports AES-GCM and AES-CBC.'],
		[
			'Can I generate a random key and IV here?',
			'Yes. You can generate random AES keys and IVs directly in the browser.'
		],
		['Is the plaintext uploaded anywhere?', 'No. Encryption runs locally in the browser.']
	];
</script>

<AesTool code="en" structuredData={faqStructuredData(questions)} />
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

	<h3>AES-GCM or AES-CBC: which should I use?</h3>
	<p>
		Use AES-GCM for new work. GCM encrypts the text and adds a 16-byte authentication tag, so
		decryption fails if anyone changes the ciphertext, the key or the IV. CBC only hides the text.
		It cannot tell you whether the data was modified, so it needs a separate message authentication
		code (MAC) such as HMAC. Choose CBC when another system already requires it.
	</p>
	<p>
		You can see the difference by encrypting <code>Hello</code> with each mode. GCM returns 21 bytes:
		5 bytes of ciphertext followed by the tag. CBC returns 16 bytes because it pads the text to one full
		block.
	</p>

	<h3>What is the IV, and does it need to be secret?</h3>
	<p>
		The initialization vector (IV) makes the same text encrypt to a different result each time. It
		is not secret. Store or send it with the ciphertext, because decryption needs the same IV. What
		matters is that you never reuse an IV with the same key. With GCM, a repeated IV exposes
		information about both messages and lets an attacker forge valid tags. This tool uses a 12-byte
		IV for GCM, the length that
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed external reference page -->
		<a
			href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf"
			rel="noreferrer">NIST SP 800-38D</a
		>
		recommends, and a 16-byte IV for CBC, which must be unpredictable. Press Generate for a new IV before
		each encryption.
	</p>

	<h3>AES-128 or AES-256: what is the difference?</h3>
	<p>
		Both encrypt 16-byte blocks with the same algorithm. AES-128 uses a 16-byte key and 10 rounds,
		and AES-256 uses a 32-byte key and 14 rounds. Both are considered secure today. Pick AES-256
		when a policy requires it or when you want a larger margin. This tool accepts both, and the key
		must be exactly that many bytes. Check the length in the format you paste:
	</p>
	<FactTable
		caption="Lengths this tool expects"
		head={['Value', 'Bytes', 'Base64', 'Hex']}
		rows={keyLengths.map((item) => [item.name, item.bytes, item.base64, item.hex])}
	/>

	<h3>Is AES-256 safe against quantum computers?</h3>
	<p>
		Yes, according to NIST. The known quantum attack on AES, Grover's algorithm, needs quadratically
		fewer steps than a classical key search, but those steps must run one after another and do not
		spread well across many machines. The
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed external reference page -->
		<a href="https://csrc.nist.gov/projects/post-quantum-cryptography/faqs" rel="noreferrer"
			>NIST post-quantum FAQ</a
		>
		concludes that Grover's algorithm "will provide little or no advantage in attacking AES, and AES 128
		will remain secure for decades to come". AES-256 keeps an even larger margin. Quantum computers threaten
		public-key algorithms instead, such as RSA and the elliptic-curve keys used by Bitcoin and Ethereum.
		The
		<a href={resolve('/crypto/quantum-security-guide', {})}>Quantum Security Guide</a> explains that risk.
	</p>

	<h3>Why is the encrypted text longer than the original?</h3>
	<p>
		Three things add length. GCM appends a 16-byte tag. CBC pads the text to the next multiple of 16
		bytes and adds a full block when the text already fills one exactly. Writing the bytes as text
		adds more: Base64 uses 4 characters for every 3 bytes, and Hex uses 2 characters per byte.
		Lengths count UTF-8 bytes, so a character such as é or 한 takes 2 or 3 bytes.
	</p>
	<FactTable
		caption="Encrypted length of a 5, 16 and 100-byte text"
		head={['Text', 'Mode', 'Bytes', 'Base64', 'Hex']}
		rows={exampleLengths.flatMap((item) => [
			[item.text, 'GCM', item.gcm.bytes, item.gcm.base64, item.gcm.hex],
			[item.text, 'CBC', item.cbc.bytes, item.cbc.base64, item.cbc.hex]
		])}
	/>

	<FaqList {questions} />
</div>
