<script lang="ts">
	import Directory from '$lib/crypto/Directory.svelte';
	import type { PageData } from './$types';
	export let data: PageData;
</script>

<Directory lang={data.lang} />
