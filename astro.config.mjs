// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Your GitHub Pages URL. The repo should be named `AkshPatel63.github.io`;
	// with any other repo name you'd also need `base: '/<repo-name>'`.
	site: 'https://akshpatel63.github.io',
	integrations: [sitemap()],
	markdown: {
		shikiConfig: {
			theme: 'rose-pine-dawn',
		},
	},
});
