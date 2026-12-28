<script lang="ts">
	import type { Faq } from '$lib/utils/faq';
	export let questions: Faq;
	export let heading = 'Frequently Asked Questions';
</script>

<h3>{heading}</h3>
<dl>
	{#each questions as [question, answer] (question)}
		<dt>{question}</dt>
		<dd>{answer}</dd>
	{/each}
</dl>
