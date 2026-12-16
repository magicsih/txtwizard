import type { Handle } from '@sveltejs/kit';
import { localized } from '$lib/tools/language';

export const handle: Handle = ({ event, resolve }) => {
	const lang = localized(event.params.lang ?? 'en');
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('<html lang="en">', `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`)
	});
};
