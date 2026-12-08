import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 企业门户初版：纯静态输出，部署到 GitHub Pages
export default defineConfig({
  site: 'https://yunmax.cn',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
