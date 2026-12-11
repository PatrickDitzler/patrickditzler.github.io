import { defineConfig } from 'astro/config';

// The site is served from the root of https://patrickditzler.github.io,
// which requires the GitHub repository to be named "patrickditzler.github.io".
export default defineConfig({
  site: 'https://patrickditzler.github.io',
  trailingSlash: 'always',
  build: {
    // Inline page CSS so first paint finishes in a single round trip with no
    // render-blocking stylesheet request. Keep global.css lean and scope
    // heavier styles (such as prose.css) to the components that need them.
    inlineStylesheets: 'always',
  },
});
