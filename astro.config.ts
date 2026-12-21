import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site';

export default defineConfig({
  site: site.url,
  output: 'static',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
