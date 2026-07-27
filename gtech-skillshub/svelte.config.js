import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// 1. Tell Svelte to treat both .svelte and .svx files as components
	extensions: ['.svelte', '.svx'],

	// 2. Add mdsvex to the preprocess array so it compiles the markdown BEFORE Vite sees it
	preprocess: [
		vitePreprocess(),
		mdsvex({
			extensions: ['.svx']
		})
	],

	kit: {
		adapter: adapter()
	}
};

export default config;
