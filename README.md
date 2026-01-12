# Games Site 2026

一个基于 Astro 5 的现代化游戏落地页模板，采用宝可梦像素风格设计。支持多语言、SEO 优化、广告位预留，适合快速搭建游戏展示站点。

## 特性

- **Astro 5 Island Architecture** - 静态优先，按需加载交互组件
- **多语言支持** - 内置 en/de/fr/es，易于扩展
- **极致 SEO** - 每个游戏独立 SEO 配置
- **像素风格设计** - 宝可梦主题 UI
- **响应式布局** - 移动端兼容
- **广告位预留** - 支持 Google AdSense
- **快速部署** - Cloudflare Pages + GitHub Actions

## 快速开始

### 环境要求

- Node.js 18+
- npm / pnpm / yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
# 访问 http://localhost:4321
```

### 构建生产版本

```bash
npm run build
npm run preview  # 本地预览构建结果
```

## 项目结构

```
├── public/              # 静态资源 (直接复制到输出)
│   └── images/games/    # 游戏封面图片
├── src/
│   ├── assets/          # 需要 Astro 处理的资源
│   ├── components/      # 组件
│   │   ├── *.astro      # 静态 Astro 组件
│   │   └── *.tsx        # React 交互岛组件
│   ├── config/
│   │   └── site.ts      # 站点全局配置
│   ├── content.config.ts # Content Collection 定义
│   ├── data/
│   │   ├── games/{lang}/ # 游戏内容 (Markdown)
│   │   └── categories/   # 分类定义
│   ├── i18n/            # 多语言配置
│   │   ├── ui.ts        # UI 文案翻译
│   │   └── utils.ts     # i18n 工具函数
│   ├── layouts/         # 页面布局
│   ├── pages/           # 路由页面
│   └── styles/          # 全局样式
├── docs/                # 项目文档
│   ├── intent.md        # 项目意图
│   ├── spec.md          # 功能规格
│   └── plan.md          # 技术方案
└── CLAUDE.md            # AI 开发指南
```

## 添加新游戏

### 1. 创建游戏内容文件

在 `src/data/games/{lang}/` 目录下创建 Markdown 文件：

```markdown
---
title: 游戏名称
seo:
  title: SEO 标题 - 包含关键词
  description: SEO 描述，150 字以内
embedUrl: "https://example.com/game/embed"
jump: false  # true 表示跳转站外
image:
  url: /images/games/game-cover.png
  alt: 游戏截图描述
category: tower-defense  # 关联 categories 集合
tags:
  - tag1
  - tag2
rating: 4.5
isTrending: true   # 显示在 Trending 列表
isPopular: false   # 显示在 Popular 列表
publishedAt: "2024-12-01"
---

游戏详情内容，支持完整 Markdown 语法...
```

### 2. 添加游戏封面

将封面图片放入 `public/images/games/` 目录。

### 3. 多语言支持

为每种语言创建对应的内容文件：

```
src/data/games/
├── en/
│   └── my-game.md
├── de/
│   └── my-game.md
├── fr/
│   └── my-game.md
└── es/
    └── my-game.md
```

## 配置说明

### 站点配置 (`src/config/site.ts`)

```typescript
export const siteConfig = {
  name: 'Your Site Name',
  url: 'https://your-domain.com',

  // 首页主推游戏 slug
  featuredGame: 'your-game-slug',

  // 导航菜单
  nav: [
    { key: 'nav.home', href: '/' },
    { key: 'nav.games', href: '#games' },
  ],

  // Google AdSense
  ads: {
    enabled: false,  // 设为 true 开启广告
    clientId: 'ca-pub-XXXXXXXX',
  },
};
```

### 添加新语言

1. 在 `src/i18n/ui.ts` 中添加语言配置：

```typescript
export const languages = {
  en: 'English',
  de: 'Deutsch',
  zh: '中文',  // 新增
} as const;

export const ui = {
  // ... 已有语言
  zh: {
    'nav.home': '首页',
    'nav.games': '游戏',
    'game.start': '开始游戏',
    // ... 其他翻译
  },
};
```

2. 创建对应的游戏内容目录 `src/data/games/zh/`

### 数据模型

游戏 Schema (`src/content.config.ts`):

```typescript
const games = defineCollection({
  schema: z.object({
    title: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
    embedUrl: z.string(),
    jump: z.boolean().optional(),
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    category: reference("categories"),
    tags: z.string().array(),
    rating: z.number(),
    isTrending: z.boolean(),
    isPopular: z.boolean(),
    publishedAt: z.string().date(),
  }),
});
```

## 广告集成

使用 `AdSlot` 组件预留广告位：

```astro
---
import AdSlot from '@/components/AdSlot.astro';
---

<!-- 横幅广告 -->
<AdSlot type="horizontal" slot="your-ad-slot-id" />

<!-- 侧边栏广告 -->
<AdSlot type="square" slot="your-ad-slot-id" />
<AdSlot type="vertical" slot="your-ad-slot-id" />
```

在 `src/config/site.ts` 中启用广告：

```typescript
ads: {
  enabled: true,
  clientId: 'ca-pub-YOUR-REAL-ID',
}
```

## 部署

### Cloudflare Pages

1. 连接 GitHub 仓库到 Cloudflare Pages
2. 构建设置：
   - 构建命令: `npm run build`
   - 输出目录: `dist`
3. 推送代码自动触发部署

### 其他平台

构建产物在 `dist/` 目录，可部署到任何静态托管平台：

- Vercel
- Netlify
- GitHub Pages
- 任意 CDN

## 技术栈

| 技术 | 用途 |
|------|------|
| [Astro 5](https://astro.build) | 框架 |
| [TypeScript](https://typescriptlang.org) | 类型安全 |
| [TailwindCSS 4](https://tailwindcss.com) | 样式 |
| [React 19](https://react.dev) | 交互组件 |
| [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin) | Markdown 渲染 |

## 设计规范

- **像素风格**: 使用像素字体和宝可梦主题配色
- **圆角规则**: 相邻圆角元素要用间距分开，避免贴在一起
- **组件间距**: 使用 `mt-4` 或 `space-y-8` 保持适当间隙
- **响应式**: 移动端优先，垂直双列布局

## 开发指南

详细开发文档请参考：

- `docs/intent.md` - 项目意图与目标
- `docs/spec.md` - 功能规格说明
- `docs/plan.md` - 技术架构设计
- `CLAUDE.md` - AI 辅助开发指南

## License

MIT

---

**Happy Gaming!**
