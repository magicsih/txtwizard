import type { Utility } from '../model';
import { check } from './numeric';

function address(input: string) {
	check(
		/^https?:\/\//i.test(input) && !/[\s\\]/.test(input),
		'Enter a full HTTP or HTTPS address without spaces.'
	);
	const url = new URL(input);
	check(!url.username && !url.password, 'Remove credentials from the URL.');
	return url;
}

function words(text: string, locale: string) {
	const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
	return Array.from(segmenter.segment(text.normalize().toLocaleLowerCase(locale)))
		.filter((segment) => segment.isWordLike)
		.map((segment) => segment.segment);
}

function tool(config: Omit<Utility, 'category' | 'group'>): Utility {
	return {
		...config,
		category: 'marketing',
		group: 'Links & SEO',
		run(values, locale) {
			check(
				values.length === config.fields.length && values.every((v) => v.trim().length > 0),
				'Complete all fields.'
			);
			check(
				values.every((v) => v.length <= 30000),
				'Use at most 30,000 characters per field.'
			);
			return config.run(
				values.map((v) => v.trim()),
				locale
			);
		}
	};
}

export const search = [
	tool({
		id: 'utm-builder',
		title: 'UTM campaign URL builder',
		description: 'Tag a destination URL with source, medium and campaign names.',
		guide:
			'Use consistent capitalization. The builder sets utm_source, utm_medium and utm_campaign and keeps unrelated query parameters and fragments. Do not put personal data in tags. Avoid signed URLs because re-encoding can invalidate signatures.',
		fields: [
			['Landing page', 'https://example.com/shop', 'text'],
			['Source', 'newsletter', 'text'],
			['Medium', 'email', 'text'],
			['Campaign', 'spring launch', 'text']
		],
		expected: 'utm_campaign=spring+launch',
		run([input, source, medium, campaign]) {
			const url = address(input);
			url.searchParams.set('utm_source', source);
			url.searchParams.set('utm_medium', medium);
			url.searchParams.set('utm_campaign', campaign);
			return url.href;
		}
	}),
	tool({
		id: 'keyword-density',
		title: 'Keyword density',
		description: 'Count exact keyword occurrences in a draft, excluding partial matches.',
		guide:
			'Enter a single word. Both fields use word boundaries for the selected language and ignore case. Divide matches by total words. Use this to spot repetition. There is no target ranking score.',
		fields: [
			['Draft', 'Fresh coffee beans make a rich cup of coffee.', 'area'],
			['Keyword', 'coffee', 'text']
		],
		expected: '22.22%',
		run([draft, target], locale) {
			const tokens = words(draft, locale);
			const term = words(target, locale);
			check(tokens.length > 0 && term.length === 1, 'Enter a draft and a single keyword.');
			const count = tokens.filter((word) => word === term[0]).length;
			const fmt = new Intl.NumberFormat(locale);
			return (
				'Matches: ' +
				fmt.format(count) +
				' / ' +
				fmt.format(tokens.length) +
				' words\nDensity: ' +
				new Intl.NumberFormat(locale, {
					style: 'percent',
					minimumFractionDigits: 2,
					maximumFractionDigits: 2
				}).format(count / tokens.length)
			);
		}
	}),
	tool({
		id: 'keyword-gap',
		title: 'Keyword gap finder',
		description: 'Find target phrases missing from your existing keyword list.',
		guide:
			'Paste one phrase per line in both lists. Comparison ignores case and extra whitespace. The result keeps the first spelling of each missing target. It does not estimate search volume.',
		fields: [
			['Existing keywords', 'travel mug\nsteel cup', 'area'],
			['Target keywords', 'Travel Mug\ncoffee tumbler\ninsulated cup', 'area']
		],
		expected: 'coffee tumbler',
		run([existing, targets], locale) {
			const lines = (text: string) =>
				text
					.split(/\r?\n/)
					.map((line) => line.trim().normalize().replace(/\s+/g, ' '))
					.filter(Boolean);
			const key = (s: string) => s.toLocaleLowerCase(locale);
			const seen = new Set(lines(existing).map(key));
			const missing = lines(targets).filter((line) => {
				if (seen.has(key(line))) return false;
				seen.add(key(line));
				return true;
			});
			return missing.length
				? 'Missing targets (' + missing.length.toLocaleString(locale) + ')\n' + missing.join('\n')
				: 'All target keywords are present.';
		}
	}),
	tool({
		id: 'snippet-preview',
		title: 'Search snippet preview',
		description: 'Review a page title and meta description together with their character counts.',
		guide:
			'Counts include spaces and treat combined emoji as one visible character. The preview is plain text. Search engines may rewrite or truncate either line based on the query and available display width.',
		fields: [
			['Page title', 'Field guide to coffee', 'text'],
			[
				'Meta description',
				'Compare roast levels and find a brewing method for your kitchen.',
				'area'
			]
		],
		expected: '21 characters',
		run([title, description], locale) {
			const segmenter = new Intl.Segmenter(locale, { granularity: 'grapheme' });
			const count = (s: string) => Array.from(segmenter.segment(s)).length.toLocaleString(locale);
			return (
				'Title: ' +
				count(title) +
				' characters\nDescription: ' +
				count(description) +
				' characters\n\n' +
				title +
				'\n' +
				description
			);
		}
	}),
	tool({
		id: 'link-audit',
		title: 'Duplicate URL audit',
		description:
			'Check a list of web links for repeated destinations and distinct hosts without visiting them.',
		guide:
			'Enter one absolute HTTP or HTTPS URL per line. The comparison normalizes host names and ignores fragments, so hash-based app routes can look identical. Query strings and trailing path slashes are significant.',
		fields: [
			[
				'Page URLs',
				'https://example.com/news\nhttps://example.com/news#events\nhttps://example.com/about',
				'area'
			]
		],
		expected: '2 unique',
		run([input], locale) {
			const links = input
				.split(/\r?\n/)
				.map((line) => line.trim())
				.filter(Boolean);
			const hosts = new Set<string>(),
				totals = new Map<string, number>();
			for (const link of links) {
				const url = address(link);
				url.hash = '';
				hosts.add(url.hostname);
				totals.set(url.href, (totals.get(url.href) ?? 0) + 1);
			}
			const duplicates = Array.from(totals)
				.filter(([, count]) => count > 1)
				.map(([link, count]) => count.toLocaleString(locale) + '× ' + link);
			return [
				totals.size.toLocaleString(locale) + ' unique URLs',
				hosts.size.toLocaleString(locale) + ' hosts',
				(links.length - totals.size).toLocaleString(locale) + ' extra occurrences',
				...duplicates
			].join('\n');
		}
	})
];
