export const siteConfig = {
  name: 'PokePath TD',
  url: 'https://pokepathtd.dev',

  // 首页主推游戏 (slug，不含语言前缀)
  featuredGame: 'pokepath-td',

  // 导航菜单配置
  nav: [
    // { key: 'nav.home', href: '/' },
    // { key: 'nav.games', href: '#games' },
  ],

  // Google AdSense
  ads: {
    enabled: false, // 设为 true 开启广告显示
    clientId: 'ca-pub-XXXXXXXX', // 替换为实际的 AdSense Publisher ID
  },
} as const;

export type SiteConfig = typeof siteConfig;
