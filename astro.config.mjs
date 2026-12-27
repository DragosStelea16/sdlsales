import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sdlsales.ro',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/cerere-trimisa/') })],
});
