<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { edition } from '$lib/tools/language';
	import { active, preference } from '$lib/i18n/ui';
	import { browser } from '$app/environment';
	$: if (browser) active.set(edition($page.url.pathname)?.code ?? preference());
	$: if (browser) {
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

<footer class="sticky-footer">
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
