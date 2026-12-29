// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import svelte from "@astrojs/svelte";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
	site: 'https://toward.designward.io',
	integrations: [svelte(), mdx(), sitemap()],
	adapter: vercel({
		webAnalytics: { enabled: true }
	}),
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Nunito Sans',
			cssVariable: '--font-nunito',
			fallbacks: ['sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Lora',
			cssVariable: '--font-lora',
			fallbacks: ['serif'],
		},
	],
	image: {
		responsiveStyles: true
	}
});
