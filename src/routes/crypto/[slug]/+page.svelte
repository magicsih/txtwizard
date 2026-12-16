<script lang="ts">
	import CryptoPage from '$lib/crypto/CryptoPage.svelte';
	import type { PageData } from './$types';
	export let data: PageData;
</script>

{#key data.slug + data.lang}
	<CryptoPage slug={data.slug} lang={data.lang} />
{/key}
