import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cokyo-portfolio.netlify.app',
  integrations: [sitemap()],
  // CSS nhỏ, nhúng thẳng vào HTML để không chặn hiển thị
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
