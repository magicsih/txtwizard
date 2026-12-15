import { define, input, area, choice, numeric, integer, lines, requireValue, join } from './shared';
const data = define('coding', 'Data structures');
const dev = define('coding', 'Developer helpers');

function digits(s: string, base: number) {
	requireValue(s.length <= 1024 && /^-?[a-z0-9]+$/i.test(s));
	let n = 0n;
	for (const ch of s.replace(/^-/, '').toLowerCase()) {
		const d = parseInt(ch, 36);
		requireValue(d < base);
		n = n * BigInt(base) + BigInt(d);
	}
	return s.startsWith('-') ? -n : n;
}
function object(v: unknown): v is Record<string, unknown> {
	return v !== null && typeof v === 'object' && !Array.isArray(v);
}
function json(s: string): unknown {
	return JSON.parse(s, (_, v: unknown) => {
		if (typeof v === 'number')
			requireValue(Number.isFinite(v) && (!Number.isInteger(v) || Number.isSafeInteger(v)));
		return v;
	});
}
function pretty(v: unknown) {
	return JSON.stringify(v, null, 2);
}
function patch(target: unknown, change: unknown, depth = 0): unknown {
	requireValue(depth < 64);
	if (!object(change)) return change;
	const result: Record<string, unknown> = Object.assign(
		Object.create(null),
		object(target) ? target : {}
	);
	for (const [k, v] of Object.entries(change)) {
		if (v === null) delete result[k];
		else result[k] = patch(result[k], v, depth + 1);
	}
	return result;
}
function flatten(value: unknown) {
	const pairs: [string, unknown][] = [];
	let length = 0;
	function walk(item: unknown, path: string, depth: number) {
		requireValue(depth < 64);
		if (item && typeof item === 'object' && Object.keys(item).length) {
			for (const [k, v] of Object.entries(item))
				walk(v, path + '/' + k.replaceAll('~', '~0').replaceAll('/', '~1'), depth + 1);
		} else {
			length += path.length;
			requireValue(length <= 500000);
			pairs.push([path, item]);
		}
	}
	walk(value, '', 0);
	return pretty(Object.fromEntries(pairs));
}
function version(s: string) {
	const m = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\w.-]+))?(?:\+([\w.-]+))?$/.exec(s);
	requireValue(m && s.length <= 256 && !s.includes('_'));
	for (const x of [m[4], m[5]]) if (x) requireValue(x.split('.').every(Boolean));
	const pre = m[4]?.split('.');
	requireValue(!pre?.some((x) => /^0\d+$/.test(x)));
	return { s, core: m.slice(1, 4).map(BigInt), pre };
}
function order(a: ReturnType<typeof version>, b: ReturnType<typeof version>) {
	for (let i = 0; i < 3; i++) if (a.core[i] !== b.core[i]) return a.core[i] < b.core[i] ? -1 : 1;
	if (!a.pre || !b.pre) return Number(!a.pre) - Number(!b.pre);
	for (let i = 0; i < Math.min(a.pre.length, b.pre.length); i++) {
		const x = a.pre[i],
			y = b.pre[i];
		if (x === y) continue;
		const nx = /^\d+$/.test(x),
			ny = /^\d+$/.test(y);
		if (nx && ny) return BigInt(x) < BigInt(y) ? -1 : 1;
		if (nx !== ny) return nx ? -1 : 1;
		return x < y ? -1 : 1;
	}
	return a.pre.length - b.pre.length;
}
function relative(s: string) {
	const names: string[] = [];
	requireValue(s.startsWith('/'));
	for (const part of s.split('/')) {
		if (part === '..') names.pop();
		else if (part && part !== '.') names.push(part);
	}
	return names;
}
export const coding = [
	dev(
		'radix',
		'Integer base converter',
		'Convert signed whole numbers between bases 2 through 36.',
		'Enter up to 1,024 digits without prefixes. Letters A through Z represent values 10 through 35.',
		[input('Integer', 'FF00'), numeric('From base', 16), numeric('To base', 10)],
		'65280',
		([s, a, b]) =>
			digits(s, integer(a, 2, 36))
				.toString(integer(b, 2, 36))
				.toUpperCase()
	),
	dev(
		'bitwise',
		'Bit mask calculator',
		'Combine two unsigned 32-bit masks and inspect the binary result.',
		'Enter decimal masks up to 4,294,967,295. AND keeps shared bits, OR keeps either bit and XOR keeps differences.',
		[numeric('Mask A', 170), choice('Operation', 'XOR', 'AND', 'OR'), numeric('Mask B', 15)],
		'0x000000A5',
		([a, op, b]) => {
			const x = integer(a, 0, 4294967295),
				y = integer(b, 0, 4294967295);
			const value = (op === 'AND' ? x & y : op === 'OR' ? x | y : x ^ y) >>> 0;
			return [
				value,
				'0x' + value.toString(16).toUpperCase().padStart(8, '0'),
				value.toString(2).padStart(32, '0')
			].join('\n');
		}
	),
	dev(
		'byte-order',
		'Byte order swap',
		'Reverse the byte order inside each fixed-width word.',
		'Enter complete groups of hex bytes with optional spaces. Choose the byte width of one word.',
		[input('Hex bytes', '01 02 03 04 FE DC BA 98'), choice('Bytes per word', '4', '2', '8')],
		'04 03 02 01',
		([s, w]) => {
			const hex = s.replace(/\s/g, '').toUpperCase();
			requireValue(/^[0-9A-F]+$/.test(hex) && hex.length % (+w * 2) === 0);
			const bytes = hex.match(/../g)!,
				out = [];
			for (let i = 0; i < bytes.length; i += +w)
				out.push(
					bytes
						.slice(i, i + +w)
						.reverse()
						.join(' ')
				);
			return out.join('\n');
		}
	),
	dev(
		'unix-permissions',
		'Unix permission reader',
		'Read the owner, group and other permissions in an octal mode.',
		'Use three octal digits. Each digit adds read (4), write (2) and execute (1). Special mode bits are excluded.',
		[input('Mode', '640')],
		'rw-r-----',
		([s]) => {
			requireValue(/^[0-7]{3}$/.test(s));
			const modes = [...s].map((x) =>
				[4, 2, 1].map((bit, i) => (Number(x) & bit ? 'rwx'[i] : '-')).join('')
			);
			return (
				modes.join('') +
				'\n' +
				modes.map((m, i) => ['Owner', 'Group', 'Others'][i] + ': ' + m).join('\n')
			);
		}
	),
	dev(
		'version-order',
		'Semantic version sorter',
		'Order software releases by version precedence.',
		'Use one major.minor.patch version per line. Prereleases come first and build metadata does not affect order.',
		[area('Versions', '2.0.0\n1.10.0\n2.0.0-beta.2\n1.9.0')],
		'1.9.0\n1.10.0',
		([s]) =>
			lines(s)
				.map(version)
				.sort(order)
				.map((v) => v.s)
				.join('\n')
	),
	dev(
		'package-changes',
		'Dependency change report',
		'Compare dependency declarations from two package manifests.',
		'Paste two package.json documents. This checks declared ranges in dependencies and devDependencies without installing packages.',
		[
			area('Before', '{"dependencies":{"demo":"1.0.0"}}'),
			area('After', '{"dependencies":{"demo":"2.1.0","docs":"1.0.0"}}')
		],
		'demo: 1.0.0 → 2.1.0',
		([a, b]) => {
			const get = (s: string) => {
				const root = json(s);
				requireValue(object(root));
				const map = new Map<string, string>();
				for (const group of ['dependencies', 'devDependencies']) {
					const entries = root[group] ?? {};
					requireValue(object(entries));
					for (const [key, range] of Object.entries(entries)) {
						requireValue(typeof range === 'string');
						map.set(group + ' / ' + key, range);
					}
				}
				return map;
			};
			const old = get(a),
				next = get(b);
			return join(
				[...new Set([...old.keys(), ...next.keys()])]
					.filter((k) => old.get(k) !== next.get(k))
					.map((k) => k + ': ' + (old.get(k) ?? 'absent') + ' → ' + (next.get(k) ?? 'removed'))
			);
		}
	),
	dev(
		'env-inventory',
		'Environment variable checklist',
		'Find missing or unexpected configuration names.',
		'Paste names only, one per line. Values and assignments are rejected. Names are case sensitive.',
		[area('Required names', 'PORT\nREGION\nLOG_LEVEL'), area('Available names', 'PORT\nCACHE_DIR')],
		'Missing: REGION',
		([a, b]) => {
			const names = (s: string) => {
				const list = lines(s);
				requireValue(list.every((k) => /^[A-Za-z_]\w*$/.test(k)));
				return new Set(list);
			};
			const required = names(a),
				available = names(b);
			return join([
				...Array.from(required)
					.filter((x) => !available.has(x))
					.map((x) => 'Missing: ' + x),
				...Array.from(available)
					.filter((x) => !required.has(x))
					.map((x) => 'Extra: ' + x)
			]);
		}
	),
	dev(
		'url-parts',
		'URL component inspector',
		'Separate an HTTP address into origin, path, query pairs and fragment.',
		'Use an absolute URL without credentials or private values. Repeated query parameters remain separate. No address is fetched.',
		[input('Public URL', 'https://example.org/shop?q=blue%20sky&tag=new#top')],
		'q = blue sky',
		([s]) => {
			const u = new URL(s);
			requireValue(['https:', 'http:'].includes(u.protocol) && !u.username && !u.password);
			return [
				u.origin,
				u.pathname,
				...Array.from(u.searchParams, ([k, v]) => k + ' = ' + v),
				u.hash
			]
				.filter(Boolean)
				.join('\n');
		}
	),
	dev(
		'relative-path',
		'Relative path finder',
		'Find a relative path from a folder to a destination.',
		'Use absolute forward-slash paths. The calculation removes dot segments and does not access files or resolve symbolic links.',
		[input('From folder', '/docs/guides'), input('Destination', '/docs/assets/logo.png')],
		'../assets/logo.png',
		([a, b]) => {
			const from = relative(a),
				to = relative(b);
			let i = 0;
			while (i < from.length && from[i] === to[i]) i++;
			return [...Array(from.length - i).fill('..'), ...to.slice(i)].join('/') || '.';
		}
	),
	data(
		'json-pointer',
		'JSON Pointer lookup',
		'Extract a nested value without copying the entire document.',
		'Start with a slash. Array indexes begin at zero. Use ~1 for a slash and ~0 for a tilde in a key.',
		[area('JSON', '{"books":[{"title":"Blue Moon"}]}'), input('Pointer', '/books/0/title')],
		'Blue Moon',
		([s, path]) => {
			let value = json(s);
			requireValue(path.startsWith('/') && !/~(?![01])/.test(path));
			for (const token of path.slice(1).split('/')) {
				const key = token.replaceAll('~1', '/').replaceAll('~0', '~');
				requireValue(value !== null && typeof value === 'object' && Object.hasOwn(value, key));
				if (Array.isArray(value)) requireValue(/^(0|[1-9]\d*)$/.test(key));
				value = (value as Record<string, unknown>)[key];
			}
			return pretty(value);
		}
	),
	data(
		'flatten-json',
		'JSON leaf map',
		'List every leaf value under its escaped JSON Pointer path.',
		'Empty arrays and objects are kept. The map supports nesting up to 63 levels and limits combined path length.',
		[area('JSON', '{"site":{"flags":[true,false]}}')],
		'/site/flags/1',
		([s]) => flatten(json(s))
	),
	data(
		'merge-patch',
		'JSON Merge Patch preview',
		'Apply a partial update to a JSON document locally.',
		'Object keys update recursively. Null removes a key inside an object and arrays replace existing arrays in full.',
		[
			area('Document', '{"theme":"light","legacy":true}'),
			area('Patch', '{"theme":"dark","legacy":null}')
		],
		'"theme": "dark"',
		([a, b]) => pretty(patch(json(a), json(b)))
	),
	data(
		'json-lines',
		'JSON Lines converter',
		'Move records between newline-delimited JSON and an array.',
		'Each nonblank input line must contain one complete JSON value. The reverse direction requires a nonempty array.',
		[
			area('Records', '{"id":1}\n{"id":2}'),
			choice('Direction', 'Lines to array', 'Array to lines')
		],
		'"id": 2',
		([s, d]) => {
			if (d === 'Lines to array') return pretty(lines(s).map(json));
			const list = json(s);
			requireValue(Array.isArray(list) && list.length);
			return list.map((item) => JSON.stringify(item)).join('\n');
		}
	),
	data(
		'csv-transpose',
		'CSV transposer',
		'Swap rows and columns, including quoted cells.',
		'Supply equally wide comma-separated rows. Spreadsheet formula prefixes are escaped in the result.',
		[area('CSV', 'Name,June,July\nA,10,12\nB,20,18')],
		'June,10,20',
		async ([s]) => {
			const csv = (await import('papaparse')).default;
			const parsed = csv.parse<string[]>(s.trim(), { delimiter: ',' });
			const rows = parsed.data;
			requireValue(
				!parsed.errors.length && rows.length && rows.every((r) => r.length === rows[0].length)
			);
			return csv.unparse(
				rows[0].map((_, i) => rows.map((r) => r[i])),
				{ escapeFormulae: true, newline: '\n' }
			);
		}
	),
	data(
		'sheet-column',
		'Spreadsheet column converter',
		'Match a spreadsheet column label to its one-based position.',
		'Use letters A to Z or a positive column number. Up to six letters are supported.',
		[input('Column label or number', 'AZ')],
		'AZ = 52',
		([s]) => {
			let label = s.toUpperCase(),
				n = 0;
			if (/^[A-Z]{1,6}$/.test(label)) for (const ch of label) n = n * 26 + ch.charCodeAt(0) - 64;
			else {
				requireValue(/^\d+$/.test(s));
				let value = integer(s, 1, 321272406);
				n = value;
				label = '';
				while (value) {
					value--;
					label = String.fromCharCode(65 + (value % 26)) + label;
					value = Math.floor(value / 26);
				}
			}
			return label + ' = ' + n;
		}
	),
	dev(
		'unicode-inspector',
		'Unicode code point inspector',
		'Inspect each Unicode character and its UTF-8 bytes.',
		'Enter up to 1,000 characters. Combining marks and emoji sequences can contain several code points.',
		[input('Text', 'A🌍')],
		'U+1F30D',
		([s]) => {
			requireValue([...s].length <= 1000);
			const encode = new TextEncoder();
			return [...s]
				.map(
					(c) =>
						JSON.stringify(c) +
						'  U+' +
						c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0') +
						'  ' +
						Array.from(encode.encode(c), (b) => b.toString(16).padStart(2, '0')).join(' ')
				)
				.join('\n');
		}
	),
	dev(
		'bracket-balance',
		'Bracket balance checker',
		'Locate mismatched parentheses, braces or square brackets.',
		'All brackets count, including those inside quotes. Positions count Unicode code points from one. No code runs.',
		[area('Expression', 'sum([1, 2], {x: 4})')],
		'Balanced: 3 pairs',
		([s]) => {
			const stack: { char: string; pos: number }[] = [];
			let pos = 0,
				total = 0;
			for (const c of s) {
				pos++;
				if ('([{'.includes(c)) stack.push({ char: c, pos });
				else if (')]}'.includes(c)) {
					const open = stack.pop();
					if (!open || '([{'.indexOf(open.char) !== ')]}'.indexOf(c))
						return 'Unexpected ' + c + ' at ' + pos;
					total++;
				}
			}
			return stack.length
				? 'Unclosed ' + stack[0].char + ' at ' + stack[0].pos
				: 'Balanced: ' + total + ' pairs';
		}
	),
	dev(
		'uuid-inspector',
		'UUID structure inspector',
		'Read version and variant bits from a UUID.',
		'Use the 8-4-4-4-12 hexadecimal layout. This describes the layout only and cannot establish uniqueness.',
		[input('UUID', '123e4567-e89b-42d3-a456-426614174000')],
		'Version 4',
		([s]) => {
			requireValue(/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(s));
			const v = parseInt(s[19], 16);
			return (
				'Version ' +
				parseInt(s[14], 16) +
				'\nVariant bits: ' +
				v
					.toString(2)
					.padStart(4, '0')
					.slice(0, v < 8 ? 1 : v < 12 ? 2 : 3)
			);
		}
	)
];
