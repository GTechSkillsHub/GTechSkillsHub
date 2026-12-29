import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const KEY = 'gtech-completed-modules';

function read(): string[] {
	if (!browser) return [];
	try {
		const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
		return Array.isArray(saved) ? saved.filter((v) => typeof v === 'string') : [];
	} catch {
		return [];
	}
}

const { subscribe, set, update } = writable<string[]>([]);

/** Completed module paths ("phase-1/module-1"), saved in this browser only. */
export const progress = {
	subscribe,
	/** Call from onMount, so server and client render the same first frame. */
	load: () => set(read()),
	toggle: (path: string) =>
		update((done) => {
			const next = done.includes(path) ? done.filter((p) => p !== path) : [...done, path];
			try {
				localStorage.setItem(KEY, JSON.stringify(next));
			} catch {
				// Storage can be blocked or full; progress then lasts for this visit only.
			}
			return next;
		})
};
