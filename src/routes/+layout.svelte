<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import ToolLanguages from '$lib/components/ToolLanguages.svelte';
	import { edition } from '$lib/tools/language';
	import { active, preference } from '$lib/i18n/ui';
	import { browser } from '$app/environment';
	$: currentEdition = edition($page.url.pathname);
	$: if (browser) active.set(currentEdition?.code ?? preference());
	// Loading a page resets the document language to its message bundle, so set it after each visit.
	$: if (browser && $page.url) {
		document.documentElement.lang = $active;
		document.documentElement.dir = $active === 'ar' ? 'rtl' : 'ltr';
	}
	import Navigation from '$lib/components/directory/Navigation.svelte';
	import './directory.css';
	import { initTrafficQuality } from '$lib/utils/analytics';

	onMount(initTrafficQuality);

	export let data: {
		buildInfo: {
			buildNumber: string | number;
			date: string;
		};
	};
</script>

<Navigation />
<slot />
{#if currentEdition}
	<ToolLanguages {...currentEdition} />
{/if}

<footer class="sticky-footer" class:flow={!!currentEdition}>
	<div class="footer-content">
		<p>
			&copy; {new Date().getFullYear()} TxtWizard<br />
			<small>
				Build #{data.buildInfo.buildNumber} | Deployed at {data.buildInfo.date}<br />
				If you need a feature, please
				<a
					href="https://github.com/magicsih/txtwizard/issues"
					target="_blank"
					rel="noopener noreferrer">open an issue</a
				>
				or
				<a
					href="https://github.com/magicsih/txtwizard/pulls"
					target="_blank"
					rel="noopener noreferrer">create a PR</a
				>
				on
				<a href="https://github.com/magicsih/txtwizard" target="_blank" rel="noopener noreferrer"
					>GitHub</a
				>.
			</small>
		</p>
	</div>
</footer>

<style>
	.sticky-footer.flow {
		position: static;
	}
</style>
