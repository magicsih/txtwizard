import { processPdf } from './document';
self.onmessage = async ({ data }) => {
	const { id, files, args } = data;
	try {
		const result = await processPdf(id, new Uint8Array(await files[0].arrayBuffer()), args);
		self.postMessage({ result });
	} catch (e) {
		self.postMessage({
			error:
				e instanceof Error && e.message.length < 135
					? e.message
					: 'Could not process this file. Try a smaller or simpler input.'
		});
	}
};
