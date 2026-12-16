<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
	import KeyGenerator from '$lib/components/KeyGenerator.svelte';
	import { keyCopy } from '$lib/i18n/keys';
	import { localePath } from '$lib/tools/language';
	import type { PageData } from './$types';

	export let data: PageData;
	$: lang = data.lang;
	$: copy = keyCopy[lang];
</script>

<SeoHead
	title={copy.title + ' | TxtWizard'}
	description={copy.description}
	path={localePath(lang, '/key-generation')}
/>
<ToolLanguages code={lang} path="/key-generation" />
{#key lang}
	<KeyGenerator {lang} />
{/key}
