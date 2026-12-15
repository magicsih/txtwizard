import { convert } from './developer';
self.onmessage = async ({ data }) => {
	try {
		const result = await convert(data.id, data.input, data.zone);
		if (!result || result.length > 4000000) throw Error();
		self.postMessage({ result });
	} catch {
		self.postMessage({ error: true });
	}
};
