// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.takuya-oshima.com',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Roboto',
			cssVariable: '--font-roboto',
			weights: [300, 400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
		{
			// English display headings (Didot-like). opsz axis gives high contrast at large sizes.
			provider: fontProviders.google(),
			name: 'Bodoni Moda',
			cssVariable: '--font-bodoni',
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['serif'],
			options: {
				experimental: {
					variableAxis: { opsz: [[6, 96]] },
				},
			},
		},
		{
			provider: fontProviders.google(),
			name: 'Noto Sans JP',
			cssVariable: '--font-noto-sans-jp',
			weights: [400, 500, 700],
			styles: ['normal'],
			fallbacks: ['sans-serif'],
		},
	],
});
