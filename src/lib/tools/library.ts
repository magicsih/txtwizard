import { writable } from 'svelte/store';
import { historyPaths, readPaths } from './directory';
function library(key: string, limit: number) {
	const { subscribe, set, update } = writable<string[]>([]);
	function load() {
		set(readPaths(() => localStorage.getItem(key)).slice(0, limit));
	}
	function change(fn: (paths: string[]) => string[]) {
		update((previous) => {
			const paths = fn(previous);
			try {
				localStorage.setItem(key, JSON.stringify(paths));
			} catch {
				/* Keep the in-memory copy. */
			}
			return paths;
		});
	}
	return { subscribe, load, change };
}
export const favorites = library('txtwizard.favorites', Infinity);
export const recent = library('txtwizard.recent', 5);
export function visit(path: string) {
	recent.change((paths) => historyPaths(path, paths));
}
