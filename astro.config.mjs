import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.juniorgutierrez.com',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  base: '/',
  trailingSlash: 'always',
  telemetry: false,
});
