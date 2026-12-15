function infer(v: unknown, depth = 0): string {
	if (depth > 32) throw Error();
	if (v === null) return 'null';
	if (Array.isArray(v))
		return (
			'Array<' + ([...new Set(v.map((x) => infer(x, depth + 1)))].join(' | ') || 'unknown') + '>'
		);
	if (typeof v === 'object')
		return (
			'{\n' +
			Object.entries(v)
				.map(
					([k, x]) =>
						'  ' + JSON.stringify(k) + ': ' + infer(x, depth + 1).replaceAll('\n', '\n  ') + ';'
				)
				.join('\n') +
			'\n}'
		);
	return typeof v;
}
const explain: Record<string, string> = {
	'^': 'start of input',
	$: 'end of input',
	'+': 'one or more',
	'*': 'zero or more',
	'?': 'optional',
	'\\d': 'digit',
	'\\s': 'whitespace',
	'\\w': 'word character',
	'.': 'any character except line breaks',
	'\\b': 'word boundary'
};
export async function convert(id: string, s: string, tz = 'UTC'): Promise<string> {
	if (!s.trim() || s.length > 250000) throw Error();
	switch (id) {
		case 'json-repair':
			return (await import('jsonrepair')).jsonrepair(s);
		case 'json-csv': {
			const rows = JSON.parse(s);
			if (
				!Array.isArray(rows) ||
				!rows.length ||
				rows.some(
					(r) =>
						!r ||
						typeof r !== 'object' ||
						Array.isArray(r) ||
						Object.values(r).some((x) => x !== null && typeof x === 'object')
				)
			)
				throw Error();
			const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
			if (columns.length * rows.length > 100000) throw Error();
			return (await import('papaparse')).default.unparse(rows, { columns, escapeFormulae: true });
		}
		case 'csv-json': {
			const p = (await import('papaparse')).default.parse(s, {
				header: true,
				skipEmptyLines: true,
				delimiter: ','
			});
			if (p.errors.length) throw Error();
			return JSON.stringify(p.data, null, 2);
		}
		case 'json-yaml':
			return (await import('yaml')).stringify(JSON.parse(s));
		case 'yaml-json':
			return JSON.stringify((await import('yaml')).parse(s, { maxAliasCount: 0 }), null, 2);
		case 'typescript':
			return 'export type Data = ' + infer(JSON.parse(s)) + ';';
		case 'sql':
			return (await import('sql-formatter')).format(s, { keywordCase: 'upper' });
		case 'logs': {
			const counts = new Map<string, number>();
			for (const line of s.split(/\r?\n/).filter((l) => l.trim())) {
				const level =
					line.match(/\b(TRACE|DEBUG|INFO|WARN(?:ING)?|ERROR|FATAL)\b/i)?.[0].toUpperCase() ??
					'OTHER';
				counts.set(level, (counts.get(level) ?? 0) + 1);
			}
			return [...counts]
				.sort((a, b) => b[1] - a[1])
				.map(([k, n]) => k + ': ' + n)
				.join('\n');
		}
		case 'cron': {
			const cron = (await import('cron-parser')).CronExpressionParser.parse(s, { tz });
			const summary = (await import('cronstrue')).default.toString(s);
			const formatter = new Intl.DateTimeFormat('en-GB', {
				timeZone: tz,
				dateStyle: 'medium',
				timeStyle: 'medium'
			});
			return [summary, ...cron.take(5).map((d) => formatter.format(d.toDate()) + ' ' + tz)].join(
				'\n'
			);
		}
		case 'regex': {
			if (s.length > 1500) throw Error();
			const r = (await import('regexp-tree')).default;
			const lines: string[] = [];
			r.traverse(r.parse(new RegExp(s)), {
				'*': ({ node }) => {
					if (['RegExp', 'Alternative', 'Repetition'].includes(node.type)) return;
					const token = r.generate(node);
					lines.push(token + '  —  ' + (explain[token] ?? node.type));
				}
			});
			return lines.join('\n');
		}
		case 'uuid': {
			const count = Number(s);
			if (!Number.isInteger(count) || count < 1 || count > 10000) throw Error();
			return Array.from({ length: count }, () => crypto.randomUUID()).join('\n');
		}
		default:
			throw Error();
	}
}
