<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';

	import FaqList from '$lib/components/FaqList.svelte';
	import KeyGenerator from '$lib/components/KeyGenerator.svelte';
	import { keyCopy } from '$lib/i18n/keys';
	import { keyQuestions } from '$lib/i18n/key-questions';
	import { faqStructuredData } from '$lib/utils/faq';
	import { localePath } from '$lib/tools/language';
	import type { PageData } from './$types';

	export let data: PageData;
	$: lang = data.lang;
	$: copy = keyCopy[lang];
	$: guide = keyQuestions[lang];
</script>

<SeoHead
	title={copy.title + ' | TxtWizard'}
	description={copy.description}
	path={localePath(lang, '/key-generation')}
	structuredData={guide ? faqStructuredData(guide.questions) : null}
/>

{#key lang}
	<KeyGenerator {lang} />
{/key}

{#if guide}
	<div class="description" {lang}>
		<FaqList {...guide} />
	</div>
{/if}
