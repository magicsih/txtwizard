import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [sveltekit()],
	optimizeDeps: {
		include: [
			'cron-parser',
			'cronstrue',
			'heic-to/next',
			'jsonrepair',
			'papaparse',
			'regexp-tree',
			'sql-formatter',
			'yaml',
			'pdf-lib',
			'pdfjs-dist'
		]
	},
	test: {
		include: ['{src,scripts}/**/*.{test,spec}.{js,ts}']
	}
});
