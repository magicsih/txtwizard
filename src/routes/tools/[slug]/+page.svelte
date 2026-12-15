<script lang="ts">
	import { utilities } from '$lib/global';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Runner from '$lib/global/Runner.svelte';
	import type { PageData } from './$types';
	export let data: PageData;
	$: tool = utilities[data.index];
</script>

<SeoHead
	title={tool.title + ' | TxtWizard'}
	description={tool.description}
	path={'/tools/' + tool.id}
/>
{#key tool.id}<Runner {tool} />{/key}
