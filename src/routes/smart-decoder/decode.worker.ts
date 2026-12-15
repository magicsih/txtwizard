import { decode } from '$lib/utils/decoder';
self.onmessage = async ({ data }) => {
	try {
		self.postMessage({ result: await decode(data.input, data.mode) });
	} catch (error) {
		self.postMessage({ error: error instanceof Error ? error.message : 'damaged' });
	}
};
