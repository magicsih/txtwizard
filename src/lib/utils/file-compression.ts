import { gzip, zip, type AsyncTerminable, type FlateCallback } from 'fflate';

export const maxFile = 50 * 1024 * 1024;
export const fileFormats = {
	zip: { label: 'ZIP', suffix: '.zip', type: 'application/zip' },
	gzip: { label: 'GZIP', suffix: '.gz', type: 'application/gzip' }
};
export type FileFormat = keyof typeof fileFormats;

// Runs in a worker. Call the returned function to stop it.
export function compressFile(
	name: string,
	data: Uint8Array,
	format: FileFormat,
	done: FlateCallback
): AsyncTerminable {
	return format === 'zip'
		? zip({ [name]: data }, { level: 9 }, done)
		: gzip(data, { level: 9 }, done);
}
