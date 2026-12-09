import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// 企业门户：纯静态输出，部署到 GitHub Pages
export default defineConfig({
  // site 是 sitemap / canonical 生成绝对 URL 的依据，必须与线上域名一致
  site: 'https://yunmax.cn',
  output: 'static',
  integrations: [
    sitemap({
      // 404 页不应被搜索引擎收录
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
