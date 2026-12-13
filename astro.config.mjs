import { defineConfig } from 'astro/config';
import responsiveMarkdown from './scripts/remark-responsive.mjs';
export default defineConfig({
  site: 'https://monowar.eu.org',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [responsiveMarkdown] },
  image: { service: { entrypoint: 'astro/assets/services/noop' } }
});
