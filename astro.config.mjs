// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mayurdas.vercel.app',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true },
});
