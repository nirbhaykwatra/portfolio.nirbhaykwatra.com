// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import markdoc from '@astrojs/markdoc';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://portfolio.nirbhaykwatra.com',
  output: 'static',
  integrations: [mdx(), sitemap(), react(), markdoc()],

  markdown: {
    shikiConfig: { theme: 'one-dark-pro' },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
