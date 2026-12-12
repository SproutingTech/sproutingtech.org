// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
    site: 'https://www.sproutingtech.org',
    base: process.env.BASE_PATH || '/',
    trailingSlash: 'never',
    image: {
        responsiveStyles: true,
        layout: 'constrained',
    },
    integrations: [sitemap(), mdx()],
    markdown: {
        shikiConfig: {
            theme: 'rose-pine-dawn',
        },
    },
    redirects: {
        "/apply": "https://forms.gle/CPsFVvPfLdm7pT478",
        "/donate": "https://secure.anedot.com/sprouting-tech/donate"
    },
    prefetch: true,
});
