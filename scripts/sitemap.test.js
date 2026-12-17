import { expect, it } from 'vitest';
import { fingerprint, pageUrl, sitemap, update } from './sitemap.mjs';

const page = ({
	title = 'Fees',
	text = 'Estimate fees',
	href = '/crypto',
	build = '1',
	menu = 'Menu',
	style = 'a1'
} = {}) =>
	`<html><head><title>${title}</title><meta name="description" content="About"/></head>` +
	`<body><nav class="directory ${style}" aria-label="Main">${menu}</nav><!--[-->` +
	`<main class="${style}"><h1>${title}</h1><p>${text}</p><a class="${style}" href="${href}">More</a></main>` +
	`<footer>Build #${build}</footer><script>start(${build})</script></body></html>`;

it('builds the canonical address of each file', () => {
	expect(pageUrl('index.html')).toBe('https://www.txtwizard.net/');
	expect(pageUrl('ko/crypto.html')).toBe('https://www.txtwizard.net/ko/crypto');
	expect(pageUrl('ko/crypto/dca.html')).toBe('https://www.txtwizard.net/ko/crypto/dca');
});
it('ignores build details, shared menus, styles and the current time', () => {
	const same = fingerprint(page());
	expect(fingerprint(page({ build: '2', menu: 'New menu', style: 'b2' }))).toBe(same);
	const clock = (s, ms, iso) => fingerprint(page({ text: `Now ${s} ${ms} ${iso}` }));
	expect(clock('1797513429', '1797513429691', '2026-12-17T13:17:09.691Z')).toBe(
		clock('1801574238', '1801574238014', '2027-02-02T13:17:18.014Z')
	);
});
it('notices changes to the title, text and links', () => {
	const prints = [{}, { title: 'Gas' }, { text: 'Estimate gas' }, { href: '/ko/crypto' }].map((p) =>
		fingerprint(page(p))
	);
	expect(new Set(prints).size).toBe(4);
});
it('moves the date of changed pages only and reports new, changed and removed addresses', () => {
	const previous = {
		'/a': ['1', '2026-01-01'],
		'/b': ['2', '2026-01-01'],
		'/gone': ['3', '2026-01-01']
	};
	const { state, changed } = update({ '/a': '1', '/b': '9', '/c': '4' }, previous, '2026-12-17');
	expect(state).toEqual({
		'/a': ['1', '2026-01-01'],
		'/b': ['9', '2026-12-17'],
		'/c': ['4', '2026-12-17']
	});
	expect(changed).toEqual(['/b', '/c', '/gone']);
	expect(update({ '/a': '1' }, state, '2027-01-01').state).toEqual({ '/a': ['1', '2026-01-01'] });
});
it('writes one entry per address with its own date', () => {
	const xml = sitemap({ 'https://x/a': ['1', '2026-01-01'], 'https://x/b': ['2', '2026-12-17'] });
	expect(xml).toContain('<url><loc>https://x/a</loc><lastmod>2026-01-01</lastmod></url>');
	expect(xml).toContain('<url><loc>https://x/b</loc><lastmod>2026-12-17</lastmod></url>');
	expect(xml.match(/<url>/g)).toHaveLength(2);
});
