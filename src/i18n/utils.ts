import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getRouteFromUrl(url: URL): string {
  const pathname = url.pathname;
  const parts = pathname.split('/').filter(Boolean);

  // Check if first part is a language code
  if (parts[0] in ui) {
    return '/' + parts.slice(1).join('/');
  }
  return pathname;
}

export function getLocalizedPath(path: string, lang: Lang): string {
  if (lang === defaultLang) {
    return path === '/' ? '/' : path;
  }
  // For non-default languages, avoid double slashes and trailing slashes
  if (path === '/' || path === '') {
    return `/${lang}`;
  }
  return `/${lang}${path}`;
}

// Get the slug from a game ID (e.g., "en/pokemon-tower-defense" -> "pokemon-tower-defense")
export function getSlugFromGameId(id: string): string {
  const parts = id.split('/');
  return parts.length > 1 ? parts.slice(1).join('/') : id;
}

// Get the language from a game ID (e.g., "en/pokemon-tower-defense" -> "en")
export function getLangFromGameId(id: string): Lang {
  const [lang] = id.split('/');
  return (lang in ui ? lang : defaultLang) as Lang;
}
