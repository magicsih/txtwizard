<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import Icon from '$lib/components/directory/Icon.svelte';
	import ToolList from '$lib/components/directory/ToolList.svelte';
	import { localePath } from '../tools/language';
	import type { Language } from '../i18n/ui';
	import { cryptoTool, groups, sections, slugs } from './catalog';
	import { describe } from './describe';
	import names from './names.json';
	import texts from './directory.json';
	export let lang: Language;
	$: text = texts[lang];
	$: summaries = Object.fromEntries(
		slugs.map((s) => [cryptoTool(s, 'en').href, describe(s, lang)])
	);
</script>

<SeoHead
	title={text.title + ' | TxtWizard'}
	description={text.description}
	path={localePath(lang, '/crypto')}
/>
<main class="directory" {lang}>
	<h1><Icon name="crypto" size={32} /> {text.title}</h1>
	<p>{text.description}</p>
	{#each sections as section (section)}
		<h2>{names[lang][section]}</h2>
		<ToolList
			items={groups[section].map((slug) => cryptoTool(slug, 'en'))}
			{lang}
			{summaries}
			detail
			source="category"
		/>
	{/each}
</main>
