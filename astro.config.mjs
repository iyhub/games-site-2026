// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://pokepathtd.dev',
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'es'],
    routing: {
      prefixDefaultLocale: false, // en 不需要前缀，其他语言需要 /de/, /fr/, /es/
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [react()]
});
