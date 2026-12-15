import { define, input, area, choice, numeric, integer, lines, join, requireValue } from './shared';
const edit = define('text', 'Editing');
const read = define('text', 'Language');
const rows = define('text', 'Lines and tables');
function segments(
	s: string,
	locale: string,
	granularity: 'grapheme' | 'sentence' | 'word' = 'grapheme'
) {
	const parts = new Intl.Segmenter(locale, { granularity }).segment(s);
	return Array.from(parts)
		.filter((part) => granularity !== 'word' || part.isWordLike)
		.map((p) => p.segment);
}
function terms(s: string, locale: string) {
	return segments(s.normalize('NFC').toLocaleLowerCase(locale), locale, 'word');
}
function frequency(items: string[], min: number) {
	const counts = new Map<string, number>();
	for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
	return join(
		[...counts]
			.filter(([, n]) => n >= min)
			.sort((a, b) => b[1] - a[1])
			.map(([k, v]) => k + ' × ' + v)
	);
}
function table(s: string) {
	const cells = s
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split('\t'));
	requireValue(cells.length <= 2000 && cells.every((row) => row.length === cells[0].length));
	return cells;
}
export const text = [
	edit(
		'change-case',
		'Letter case converter',
		'Change capitalization across an entire passage.',
		'Uppercase and lowercase follow your selected language. Capitalize words keeps punctuation and lowercases other letters.',
		[area('Text', 'Winter flowers'), choice('Case', 'Uppercase', 'Lowercase', 'Capitalize words')],
		'WINTER FLOWERS',
		([s, mode], l) => {
			if (mode === 'Uppercase') return s.toLocaleUpperCase(l);
			const lower = s.toLocaleLowerCase(l);
			return mode === 'Lowercase'
				? lower
				: lower.replace(/(^|[^\p{L}\p{M}])(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase(l));
		}
	),
	rows(
		'sort-lines',
		'Natural line sorter',
		'Sort names or numbered items using language-aware ordering.',
		'Enter one item per line. Blank lines are skipped, outer spaces are trimmed and digits are compared as numbers.',
		[area('Items', 'Box 10\nBox 2\nBox 1'), choice('Order', 'Ascending', 'Descending')],
		'Box 1\nBox 2',
		([s, d], l) => {
			const collator = new Intl.Collator(l, { numeric: true });
			return lines(s)
				.sort((a, b) => collator.compare(a, b) * (d === 'Ascending' ? 1 : -1))
				.join('\n');
		}
	),
	edit(
		'clean-spacing',
		'Whitespace cleaner',
		'Remove repeated spaces and tabs while keeping paragraph boundaries.',
		'Choose whether to preserve line breaks or join wrapped lines within each paragraph.',
		[
			area('Text', 'First   draft\non  paper.\n\nNext page.'),
			choice('Line breaks', 'Join paragraph lines', 'Keep lines')
		],
		'First draft on paper.',
		([s, m]) => {
			const cleaned = s
				.split(/\r?\n/)
				.map((row) => row.trim().replace(/\s+/g, ' '))
				.join('\n')
				.trim();
			return m === 'Keep lines'
				? cleaned
				: cleaned
						.split(/\n{2,}/)
						.map((p) => p.replaceAll('\n', ' '))
						.join('\n\n');
		}
	),
	edit(
		'literal-replace',
		'Literal find and replace',
		'Replace exact text without regex or special replacement tokens.',
		'Matches are case sensitive and do not overlap. Use a short replacement to keep the result under one million characters.',
		[area('Source', 'Unit A · Unit B'), input('Find', 'Unit'), input('Replace with', 'Section')],
		'Section A · Section B',
		([s, a, b]) => {
			const pieces = s.split(a);
			requireValue(s.length + (pieces.length - 1) * (b.length - a.length) <= 1e6);
			return pieces.join(b);
		}
	),
	edit(
		'word-wrap',
		'Word wrap formatter',
		'Wrap prose to a chosen character count per line.',
		'Each paragraph stays separate. Words longer than the limit stay intact. Width counts Unicode characters, not pixels.',
		[
			area('Prose', 'The quick brown fox jumps over the fence.'),
			numeric('Characters per line', 15)
		],
		'The quick brown\nfox jumps',
		([s, width]) => {
			const limit = integer(width, 1, 500);
			return s
				.split(/\r?\n/)
				.map((line) => {
					const output: string[] = [];
					let current = '',
						n = 0;
					for (const word of line.trim().split(/\s+/)) {
						const count = Array.from(word).length;
						if (current && n + 1 + count > limit) {
							output.push(current);
							current = '';
							n = 0;
						}
						if (current) {
							current += ' ';
							n++;
						}
						current += word;
						n += count;
					}
					return [...output, current].join('\n');
				})
				.join('\n');
		}
	),
	rows(
		'number-lines',
		'Line number generator',
		'Add consecutive numbers to a list or source excerpt.',
		'Choose a starting number from zero. Blank lines count so the labels keep their original positions.',
		[area('Lines', 'Review notes\nSend report'), numeric('First number', 7)],
		'7. Review notes',
		([s, n]) => {
			const start = integer(n, 0, 1e6);
			return s
				.split(/\r?\n/)
				.map((x, i) => start + i + '. ' + x)
				.join('\n');
		}
	),
	rows(
		'decorate-lines',
		'Line prefix and suffix tool',
		'Add a fixed marker before or after each nonblank item.',
		'Use a short label of up to 100 characters. Only outer spaces are removed from the original lines.',
		[area('Items', 'Maps\nTickets'), input('Marker', '✓'), choice('Position', 'Before', 'After')],
		'✓ Maps',
		([s, mark, pos]) => {
			requireValue(mark.length <= 100);
			return lines(s)
				.map((x) => (pos === 'Before' ? mark + ' ' + x : x + ' ' + mark))
				.join('\n');
		}
	),
	rows(
		'line-filter',
		'Line filter',
		'Keep or discard lines that contain a phrase.',
		'Enter a literal phrase. Matching ignores letter case in your selected language and preserves the original lines.',
		[
			area('Text', 'Blue car\nRed car\nBlue boat'),
			input('Phrase', 'blue'),
			choice('Action', 'Keep', 'Discard')
		],
		'Blue car\nBlue boat',
		([s, q, mode], l) => {
			const target = q.toLocaleLowerCase(l);
			return join(
				s
					.split(/\r?\n/)
					.filter((line) => line.toLocaleLowerCase(l).includes(target) === (mode === 'Keep'))
			);
		}
	),
	rows(
		'list-delimiter',
		'List delimiter converter',
		'Turn a simple delimited list into lines or another separator.',
		'Choose how to split and join the items. Empty items are skipped. Quoted CSV needs a CSV parser.',
		[
			area('List', 'Madrid | Rome | Berlin'),
			choice('Input separator', 'Pipe', 'Comma', 'Semicolon', 'Line', 'Tab'),
			choice('Output separator', 'Line', 'Comma', 'Semicolon', 'Pipe', 'Tab')
		],
		'Madrid\nRome\nBerlin',
		([s, a, b]) => {
			const delimiters: Record<string, string> = {
				Pipe: '|',
				Comma: ',',
				Semicolon: ';',
				Line: '\n',
				Tab: '\t'
			};
			const items = s
				.split(delimiters[a])
				.map((x) => x.trim())
				.filter(Boolean);
			requireValue(items.length);
			return items.join(delimiters[b]);
		}
	),
	rows(
		'select-columns',
		'TSV column selector',
		'Pick columns from pasted spreadsheet rows and change their order.',
		'Use tab-separated rows of equal width. List unique one-based column numbers separated by commas.',
		[area('Pasted rows', 'Name\tCode\tTeam\nAda\tA04\tBlue'), input('Columns', '3,1')],
		'Team\tName\nBlue\tAda',
		([s, q]) => {
			const data = table(s),
				columns = q.split(',').map((x) => integer(x, 1, data[0].length) - 1);
			requireValue(new Set(columns).size === columns.length);
			return data.map((row) => columns.map((i) => row[i]).join('\t')).join('\n');
		}
	),
	rows(
		'markdown-table',
		'Markdown table builder',
		'Format pasted spreadsheet cells as a Markdown table.',
		'Paste tab-separated rows with a header. Literal pipes and backslashes are escaped. Review inline Markdown before publishing.',
		[area('Cells', 'City\tScore\nLima\t8\nOslo\t9')],
		'| Lima | 8 |',
		([s]) => {
			const data = table(s);
			data.splice(
				1,
				0,
				data[0].map(() => '---')
			);
			return data
				.map((row) => '| ' + row.map((v) => v.replace(/[\\|]/g, '\\$&')).join(' | ') + ' |')
				.join('\n');
		}
	),
	read(
		'heading-outline',
		'Markdown heading outline',
		'Extract a nested outline from Markdown heading lines.',
		'Start each heading with one to six hash signs and a space. Fenced code blocks are skipped. Underlined heading syntax is excluded.',
		[area('Markdown', '# Guide\nIntro\n## Supplies\n### Paper\n## Steps')],
		'  Supplies\n    Paper',
		([s]) => {
			const out: string[] = [];
			let fence = '';
			for (const line of s.split(/\r?\n/)) {
				const mark = /^ {0,3}(\x60{3,}|~{3,})/.exec(line)?.[1];
				if (mark) {
					if (!fence) fence = mark;
					else if (mark.startsWith(fence) && line.trim() === mark) fence = '';
					continue;
				}
				if (fence) continue;
				const m = /^ {0,3}(#{1,6})[ \t]+(.+)/.exec(line);
				if (m) out.push('  '.repeat(m[1].length - 1) + m[2].trim());
			}
			return join(out);
		}
	),
	read(
		'sentence-lines',
		'Sentence splitter',
		'Place each detected sentence on its own line.',
		'Sentence boundaries use the current interface language. Check abbreviations and quoted dialogue by hand.',
		[area('Passage', 'Morning came. The sky was clear!')],
		'Morning came.\nThe sky',
		([s], l) =>
			segments(s, l, 'sentence')
				.map((v) => v.trim())
				.join('\n')
	),
	read(
		'term-frequency',
		'Word frequency report',
		'Rank words by the number of times they occur.',
		'Words are grouped without case distinctions after Unicode normalization. Lower the minimum count to include rare words.',
		[area('Passage', 'Cloud rain cloud. Sun rain cloud.'), numeric('Minimum occurrences', 2)],
		'cloud × 3',
		([s, n], l) => frequency(terms(s, l), integer(n))
	),
	read(
		'phrase-repeats',
		'Repeated phrase finder',
		'Find repeated sequences of consecutive words.',
		'Enter two to eight words per phrase. Punctuation does not break a sequence and overlapping matches count.',
		[area('Passage', 'Deep blue water and deep blue skies.'), numeric('Words per phrase', 2)],
		'deep blue × 2',
		([s, n], l) => {
			const list = terms(s, l),
				k = integer(n, 2, 8);
			return frequency(
				Array.from({ length: Math.max(0, list.length - k + 1) }, (_, i) =>
					list.slice(i, i + k).join(' ')
				),
				2
			);
		}
	),
	edit(
		'reverse-text',
		'Grapheme reverser',
		'Reverse the reading order of characters on each line.',
		'The browser keeps emoji sequences and combining marks together. Bidirectional writing may display in a different visual order.',
		[area('Text', 'abc🌍')],
		'🌍cba',
		([s], l) => {
			const segmenter = new Intl.Segmenter(l, { granularity: 'grapheme' });
			return s
				.split(/\r?\n/)
				.map((line) =>
					Array.from(segmenter.segment(line), (x) => x.segment)
						.reverse()
						.join('')
				)
				.join('\n');
		}
	),
	edit(
		'latin-accents',
		'Latin accent remover',
		'Remove combining accents from Latin letters.',
		'This strips marks after Latin letters, preserving other scripts. Letters without a separate combining accent keep their spelling.',
		[area('Names', 'Crème brûlée · Bogotá')],
		'Creme brulee',
		([s]) =>
			s
				.normalize('NFD')
				.replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
				.normalize('NFC')
	),
	read(
		'unicode-normalize',
		'Unicode normalization',
		'Normalize visually similar Unicode sequences for storage or comparison.',
		'NFC composes characters. NFD separates marks. The compatibility forms NFKC and NFKD can change typographic distinctions.',
		[area('Text', 'ＡＢＣ ①'), choice('Form', 'NFKC', 'NFC', 'NFD', 'NFKD')],
		'ABC 1',
		([s, form]) => s.normalize(form)
	),
	read(
		'date-extractor',
		'ISO date extractor',
		'Find valid YYYY-MM-DD dates inside a document.',
		'Only complete four-digit years with months and days are recognized. Impossible dates are excluded and repetitions kept.',
		[area('Notes', 'Draft 2026-04-12. Review 2026-04-18. Skip 2026-02-30.')],
		'2026-04-12\n2026-04-18',
		([s]) =>
			join(
				(s.match(/\b\d{4}-\d\d-\d\d\b/g) ?? []).filter((d) => {
					const value = Date.parse(d);
					return Number.isFinite(value) && new Date(value).toISOString().startsWith(d);
				})
			)
	),
	edit(
		'truncate-text',
		'Text length limiter',
		'Shorten a passage to a fixed number of visible characters.',
		'An ellipsis uses one position when the passage is shortened. Combined emoji count as one character.',
		[area('Passage', 'The garden opens at noon.'), numeric('Maximum characters', 11)],
		'The garden…',
		([s, n], l) => {
			const list = segments(s, l),
				count = integer(n, 1, 50000);
			return list.length > count ? list.slice(0, count - 1).join('') + '…' : s;
		}
	)
];
