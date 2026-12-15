export type Mode = 'auto' | 'base64' | 'hex';
export const maxInput = 1024 * 1024;
const maxOutput = 8 * maxInput;
export type Result = {
	text: string;
	pretty?: string;
	format: Exclude<Mode, 'auto'>;
	gzip: boolean;
};

async function unpack(data: Uint8Array<ArrayBuffer>) {
	if (typeof DecompressionStream === 'undefined') throw Error('unsupported');
	const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { done, value } = await reader.read().catch(() => {
			throw Error('damaged');
		});
		if (done) break;
		size += value.length;
		if (size > maxOutput) {
			await reader.cancel();
			throw Error('limit');
		}
		chunks.push(value);
	}
	const result = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		result.set(chunk, offset);
		offset += chunk.length;
	}
	return result;
}

// Validate first, then indent the original tokens. Serializing JS values loses
// duplicate names, decimal spelling and integers beyond Number.MAX_SAFE_INTEGER.
function prettyJSON(text: string) {
	if (!/^\s*[[{]/.test(text)) return;
	try {
		JSON.parse(text);
	} catch {
		return;
	}
	let depth = 0,
		size = 0,
		previous = '';
	const parts: string[] = [];
	for (const [token] of text.matchAll(/"(?:[^"\\]|\\.)*"|[^\s"{}[\],:]+|[{}[\],:]/g)) {
		const closing = token === '}' || token === ']';
		const opening = previous === '{' || previous === '[';
		if (closing) depth--;
		if (depth > 128 || parts.length > 250000) return;
		const space = closing ? !opening : opening || previous === ',';
		const part = (space ? '\n' + '  '.repeat(depth) : previous === ':' ? ' ' : '') + token;
		size += part.length;
		if (size > maxOutput) return;
		parts.push(part);
		if (token === '{' || token === '[') depth++;
		previous = token;
	}
	return parts.join('');
}

export async function decode(input: string, mode: Mode): Promise<Result> {
	if (input.length > maxInput || new TextEncoder().encode(input).length > maxInput)
		throw Error('limit');
	const s = input.replace(/\s/g, '');
	const format = mode === 'auto' ? (/^1f8b/i.test(s) ? 'hex' : 'base64') : mode;
	let bytes: Uint8Array<ArrayBuffer>;
	if (!s) throw Error('format');
	if (format === 'hex') {
		if (s.length % 2 || /[^0-9a-f]/i.test(s)) throw Error('format');
		bytes = new Uint8Array(s.length / 2);
		for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
	} else {
		try {
			bytes = Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
		} catch {
			throw Error('format');
		}
	}
	const gzip = bytes[0] === 31 && bytes[1] === 139;
	if (mode === 'auto' && !gzip) throw Error('format');
	if (gzip) bytes = await unpack(bytes);
	let text: string;
	try {
		text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
	} catch {
		throw Error('binary');
	}
	if (text.includes('\0')) throw Error('binary');
	return { format, gzip, text, pretty: prettyJSON(text) };
}
