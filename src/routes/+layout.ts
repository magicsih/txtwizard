import '$lib/i18n'; // Import to initialize. Important :)
import { locale, waitLocale } from 'svelte-i18n';
import type { LayoutLoad } from './$types';
import buildInfo from '../build-info.json';
import { localized } from '$lib/tools/language';
import { browser } from '$app/environment';

export const load: LayoutLoad = async ({ params, url }) => {
	const lang = localized(params.lang ?? 'en');
	if (browser) document.documentElement.lang = lang;
	locale.set(
		params.lang || url.pathname === '/compression'
			? lang
			: browser
				? window.navigator.language
				: 'en'
	);
	await waitLocale();
	return {
		buildInfo
	};
};

export const prerender = true;
