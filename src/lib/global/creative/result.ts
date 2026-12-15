export type Output = {
	blob: Blob;
	extension: string;
	detail: string;
	colors?: string[];
	preview?: string;
};
export function textFile(text: string, extension = 'txt'): Output {
	return {
		blob: new Blob([text], { type: extension === 'txt' ? 'text/plain' : 'text/csv' }),
		extension,
		detail: text.length + ' characters',
		preview: text.slice(0, 1800)
	};
}
