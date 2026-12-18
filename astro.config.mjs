import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://mailsonm.github.io';
const base = process.env.BASE_PATH || '/codice';

export default defineConfig({
  site,
  base,
  output: 'static',
});
