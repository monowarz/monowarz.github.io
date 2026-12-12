import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://monowar.eu.org',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { service: { entrypoint: 'astro/assets/services/noop' } }
});
