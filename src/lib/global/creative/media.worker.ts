import { processPhoto } from './photo';
self.onmessage = async ({ data }) => {
	const { id, files, args } = data;
	try {
		const result = await processPhoto(id, files, args);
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
