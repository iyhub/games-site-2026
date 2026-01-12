1. **技术栈**：用什么框架、库、工具？
框架: Astro
语言: TypeScript 保证类型安全
样式: TailwindCSS + @tailwindcss/typography (Markdown渲染)
交互组件: React (Astro Islands)

**设计风格**:
- 主题: 宝可梦像素风格
- 字体: 像素字体 (Pixel Font)
- 颜色: TailwindCSS 预定义主题色变量

2. **系统架构**：整体结构如何设计？
- Astro island 架构
3. **数据模型**：数据如何组织？（如果有）

```ts
const games = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/games" }),
  schema: z.object({
    title: z.string(),
    seo: z.object({
      title: z.string(), // SEO title
      description: z.string(), // SEO description
    }),
    embedUrl: z.string(), // iframe 游戏地址
    jump: z.boolean().optional(), // 是否跳出站外,如果是跳出站外的话 需要做虚假的延迟加载动画
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    category: reference("categories"),
    tags: z.string().array(),
    rating: z.number(),
    isTrending: z.boolean(), // 是否hot games
    isPopular: z.boolean(), // 是否本周最佳
    publishedAt: z.string().date(),
  }),
});


const categories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/categories" }),
  schema: z.object({
    name: z.string(),
    seo: z.object({
      title: z.string(), // SEO title
      description: z.string(), // SEO description
    }),
  }),
});
```


4. **广告位**：预留 Google AdSense 插入位置
- 游戏播放器下方 (horizontal)
- 侧边栏 (square/vertical)
- 使用 `AdSlot` 组件，支持配置 slot ID

5. **部署方案**：如何上线和维护？
使用cloudflare pages + github actions 自动化部署