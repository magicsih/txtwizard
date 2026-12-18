<script lang="ts">
	import type { Faq } from '$lib/utils/faq';
	export let questions: Faq;
</script>

<h3>Frequently Asked Questions</h3>
<dl>
	{#each questions as [question, answer] (question)}
		<dt>{question}</dt>
		<dd>{answer}</dd>
	{/each}
</dl>
