import { createServer } from 'vite';
const server = await createServer({
	configFile: false,
	cacheDir: 'node_modules/.vite-e2e',
	optimizeDeps: { noDiscovery: true },
	logLevel: 'error',
	server: { middlewareMode: true, hmr: false, watch: null }
});
try {
	const { utilities } = await server.ssrLoadModule('/src/lib/global/index.ts');
	console.log(
		JSON.stringify(Object.fromEntries(utilities.map((t) => ['/tools/' + t.id, t.expected])))
	);
} finally {
	await server.close();
}
