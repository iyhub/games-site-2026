# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Documentation

开发前必读，按优先级排序：
1. `docs/intent.md` - 项目意图、目标用户、验收标准
2. `docs/spec.md` - 功能列表、用户旅程、非功能需求
3. `docs/plan.md` - 技术栈、架构、数据模型

## Commands

- `npm run dev` - Start development server at localhost:4321
- `npm run build` - Build for production to `./dist/`
- `npm run preview` - Preview production build locally

## Tech Stack

- **Framework**: Astro 5 (Island Architecture)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS + @tailwindcss/typography (自定义宝可梦主题色)
- **Design**: 像素风格 (Pixel Font + Pokémon theme)
- **Interactive UI**: React (for islands)
- **Deployment**: Cloudflare Pages + GitHub Actions

## Architecture

- `src/pages/` - File-based routing (.astro files become HTML pages)
- `src/layouts/` - Reusable page layouts wrapping content via `<slot />`
- `src/components/` - Astro components (static) + React/Svelte islands (interactive)
- `src/data/games/` - Game content collection (Markdown + frontmatter)
- `src/data/categories/` - Category content collection
- `src/assets/` - Images/assets processed by Astro's build pipeline
- `public/` - Static assets served as-is

## Data Model

Games and Categories use Astro Content Collections with Zod schemas. See `docs/plan.md` for full schema definitions.

- `src/data/games/*.md` - 游戏数据，frontmatter 定义元信息
- `src/data/categories/*.md` - 分类数据
- 首页展示哪个游戏由配置决定（基于 content collection 查询）

## Key Requirements

- 垂直双列布局：游戏窗口+侧边栏（热门/推荐列表）
- 多语言支持 (i18n)
- 极致 SEO 优化
- 首次加载 < 2s
- 移动端兼容

## Design Rules

- **圆角不要贴在一起**: 相邻的圆角元素会很丑，要么用间距分开，要么去掉其中一个的圆角
- **组件间距**: 使用 `mt-4` 或 `space-y-8` 保持 section 之间适当间隙

## Ad Slots

使用 `AdSlot` 组件预留 Google AdSense 广告位：
- `type="horizontal"` - 游戏播放器下方
- `type="square"` / `type="vertical"` - 侧边栏
- 传入 `slot` 属性配置实际广告 ID

全局开关在 `src/config/site.ts`:
```ts
ads: {
  enabled: false, // 设为 true 开启广告
  clientId: 'ca-pub-XXXXXXXX',
}
```
