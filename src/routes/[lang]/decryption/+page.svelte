<script lang="ts">
	import AesTool from '../../encryption/AesTool.svelte';
	import type { PageData } from './$types';
	export let data: PageData;
</script>

{#key data.lang}<AesTool code={data.lang} decrypt />{/key}
