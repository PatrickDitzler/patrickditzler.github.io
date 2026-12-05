import { defineConfig } from 'astro/config';

// The site is served from the root of https://patrickditzler.github.io,
// which requires the GitHub repository to be named "patrickditzler.github.io".
export default defineConfig({
  site: 'https://patrickditzler.github.io',
});
