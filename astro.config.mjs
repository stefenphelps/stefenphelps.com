import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://stefenphelps.com/',
	trailingSlash: 'always',
	compressHTML: false,
	markdown: {
		shikiConfig: {
			theme: 'material-theme-darker'
		}
	},
	integrations: [sitemap({ filter: (url) => new URL(url).pathname !== '/success/' })],
	prefetch: {
		defaultStrategy: 'hover'
	}
});
