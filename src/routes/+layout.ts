import { preference } from '$lib/i18n/ui';
import { initialized } from '$lib/i18n';
import { locale, waitLocale } from 'svelte-i18n';
import type { LayoutLoad } from './$types';
import buildInfo from '../build-info.json';
import { pageLanguage } from '$lib/tools/language';
import { browser } from '$app/environment';

export const load: LayoutLoad = async ({ url }) => {
	await initialized;
	const lang = pageLanguage(url.pathname, browser ? preference() : 'en');
	// The older tools have seven message bundles. Detailed tool pages have independent packs.
	await locale.set(['en', 'ko', 'fr', 'pt', 'es', 'zh', 'ru'].includes(lang) ? lang : 'en');
	await waitLocale();
	return {
		buildInfo
	};
};

export const prerender = true;
