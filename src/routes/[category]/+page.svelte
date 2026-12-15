<script lang="ts">
	import { ui, categoryName } from '$lib/i18n/ui';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import ToolList from '$lib/components/directory/ToolList.svelte';
	import Icon from '$lib/components/directory/Icon.svelte';
	import type { PageData } from './$types';
	export let data: PageData;
	$: category = data.category;
</script>

<SeoHead
	title={category.name + ' | TxtWizard'}
	description={category.description}
	path={'/' + category.id}
/>
<main class="directory">
	<h1><Icon name={category.id} size={32} /> {categoryName($ui, category.id)}</h1>
	<p>{category.description}</p>
	{#each category.groups as group (group.name)}
		<h2>{group.name}</h2>
		<ToolList items={group.tools} detail source="category" />
	{/each}
</main>
