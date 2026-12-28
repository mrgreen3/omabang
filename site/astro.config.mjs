import { defineConfig } from 'astro/config';

// Served as a GitHub project page: https://mrgreen.blog/omabang/
// `base` is required; every internal link goes through src/lib/url.ts.
export default defineConfig({
  site: 'https://mrgreen.blog',
  base: '/omabang',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
