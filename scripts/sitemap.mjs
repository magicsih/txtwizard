// Write sitemap.xml from the built pages. A page's date moves only when its content changes.
// PREVIOUS_STATE: state file of the last deployment. Without it every page gets today's date.
// CHANGED_URLS: where to write the new, changed and removed addresses for IndexNow.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const site = 'https://www.txtwizard.net/';

export function pageUrl(file) {
	return site + file.replace(/\.html$/, '').replace(/^index$/, '');
}
// Read link targets and text. Skip scripts, styles, the footer, the site menu, comments and other tags.
const parts =
	/<(script|style|footer)\b[\s\S]*?<\/\1>|<nav\b[^>]*aria-label="Main"[\s\S]*?<\/nav>|<!--[\s\S]*?-->|<a\b[^>]*?href="([^"]*)"[^>]*>|<[^>]*>|([^<]+)/g;
export function fingerprint(html) {
	const start = html.indexOf('<body');
	const head = html.slice(0, start);
	const described = [
		/<title>[^<]*/,
		/<meta name="description"[^>]*>/,
		/<script type="application\/ld\+json">[\s\S]*?<\/script>/
	].map((part) => part.exec(head)?.[0]);
	const body = [...html.slice(start).matchAll(parts)]
		.map(([, , href, text]) => href ?? text ?? '')
		.join(' ')
		// The timestamp and JWT pages print the time of the build.
		.replace(/\b(\d{10}|\d{13}|\d{4}-\d\d-\d\dT[\d:.]+Z)\b/g, '')
		.replace(/\s+/g, ' ');
	return createHash('sha256')
		.update(JSON.stringify([described, body]))
		.digest('hex')
		.slice(0, 16);
}
export function update(prints, previous, today) {
	const state = {};
	const changed = [];
	for (const [url, print] of Object.entries(prints)) {
		const same = previous[url]?.[0] === print;
		state[url] = same ? previous[url] : [print, today];
		if (!same) changed.push(url);
	}
	return { state, changed: [...changed, ...Object.keys(previous).filter((url) => !prints[url])] };
}
export function sitemap(state) {
	const entries = Object.entries(state).map(
		([url, [, date]]) => `<url><loc>${url}</loc><lastmod>${date}</lastmod></url>\n`
	);
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('')}</urlset>
`;
}

function run() {
	const prints = {};
	for (const name of readdirSync('build', { recursive: true }).sort()) {
		const file = name.replaceAll('\\', '/');
		// Verification files are copied from static and are not pages.
		if (!file.endsWith('.html') || existsSync('static/' + file)) continue;
		const html = readFileSync('build/' + file, 'utf8');
		const url = pageUrl(file);
		const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
		if (canonical !== url) throw Error(`${file}: canonical is ${canonical}, expected ${url}`);
		prints[url] = fingerprint(html);
	}
	const { PREVIOUS_STATE, CHANGED_URLS } = process.env;
	const previous = PREVIOUS_STATE ? JSON.parse(readFileSync(PREVIOUS_STATE, 'utf8')) : {};
	const { state, changed } = update(prints, previous, new Date().toISOString().slice(0, 10));
	writeFileSync('build/sitemap.xml', sitemap(state));
	writeFileSync('build/sitemap-state.json', JSON.stringify(state));
	if (CHANGED_URLS) writeFileSync(CHANGED_URLS, JSON.stringify(changed));
	console.log(`Sitemap: ${Object.keys(state).length} pages, ${changed.length} changed`);
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) run();
