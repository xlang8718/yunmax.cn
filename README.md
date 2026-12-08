# yunmax.cn · 企业门户

企业官方网站，基于 Astro 5 + Tailwind v4 构建的纯静态站点。

线上地址：<https://yunmax.cn>

## 技术栈

| 用途 | 选型 |
|---|---|
| 静态站点生成 | Astro 5（`output: static`） |
| 样式 | Tailwind CSS v4（CSS-first，通过 `@tailwindcss/vite` 插件） |
| 内容 | Markdown + Astro Content Collections |
| 托管 | GitHub Pages |
| 自动构建 | GitHub Actions |

特点：无后端、无数据库、默认零 JS，访问快、维护成本低。

## 快速开始

```bash
npm ci         # 安装依赖（按锁文件，版本稳定）
npm run dev    # 本地开发，访问 http://localhost:4321
npm run build  # 构建，产物输出到 dist/
npm run preview # 预览构建产物
```

Node.js 版本要求：22（见 `.github/workflows/deploy.yml`）。

## 目录结构

```
.
├── public/                  # 静态资源：favicon、图片等
├── src/
│   ├── config.ts            # 站点全局配置（公司名/联系方式/导航/服务项）
│   ├── content/news/        # 新闻文章（Markdown）
│   ├── components/          # 复用组件：Header/Footer/卡片等
│   ├── layouts/             # 页面布局
│   ├── pages/               # 页面：首页/关于/服务/联系/新闻
│   └── styles/global.css    # 全局样式与主题
├── .github/workflows/deploy.yml  # 自动构建与发布
├── astro.config.mjs         # Astro 配置
└── README.md
```

## 内容维护

- **改公司信息 / 联系方式**：编辑 `src/config.ts`，全站自动同步。
- **加新闻**：在 `src/content/news/` 新建 Markdown 文件，参照现有文章的头部格式。
- **改页面文案**：编辑 `src/pages/` 下对应页面。

## 部署

push 到 `main` 分支自动触发 GitHub Actions：构建 → 发布到 GitHub Pages（`gh-pages` 分支）。

首次上线需在仓库配置：

1. Settings → Pages：来源选 `gh-pages` 分支，目录选 `/ (root)`；
2. 域名 `yunmax.cn` 解析到 GitHub Pages（自定义域名需在 Pages 设置中添加）；
3. 替换 `src/config.ts` 中的占位公司信息与图片位。

## 日常发布流程

```bash
npm run build
git add .
git commit -m "说明改动"
git push origin main
```

然后到 GitHub 仓库 Actions 页确认构建为绿灯。
