import { pageLanguage } from '$lib/tools/language';
import { browser } from '$app/environment';
import { init, register } from 'svelte-i18n';

const defaultLocale = 'en';

register('en', () => import('./locales/en.json'));
register('ko', () => import('./locales/ko.json'));
register('es', () => import('./locales/es.json'));
register('fr', () => import('./locales/fr.json'));
register('pt', () => import('./locales/pt.json'));
register('ru', () => import('./locales/ru.json'));
register('zh', () => import('./locales/zh.json'));

export const initialized = init({
	fallbackLocale: defaultLocale,
	initialLocale: browser
		? pageLanguage(window.location.pathname, window.navigator.language)
		: defaultLocale
});
