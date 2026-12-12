import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://domeniu-nou.ro', // PLACEHOLDER: domeniul tău (și în src/site.ts și wrangler.jsonc)
  trailingSlash: 'always',
  integrations: [sitemap()],
});
