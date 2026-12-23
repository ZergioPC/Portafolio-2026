import { ui, defaultLang, languages, type Lang, type UIKey } from './ui';

export { ui, defaultLang, languages };
export type { Lang, UIKey };

/** Returns the locale inferred from a URL pathname, falling back to the default. */
export function getLangFromUrl(url: URL): Lang {
  // Pathname may include the Astro `base` (e.g. /Portafolio-2026/en/...). 
  // We scan segments and return the first one that is a known locale.
  const segments = url.pathname.split('/').filter(Boolean);
  for (const segment of segments) {
    if (segment in languages) return segment as Lang;
  }
  return defaultLang;
}

/**
 * Returns a translation function for the given locale.
 * - Falls back to the default locale, then to the key itself.
 * - Supports simple `{name}` interpolation via the optional `vars` map.
 */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    const dict = ui[lang] as Record<string, string>;
    const fallback = ui[defaultLang] as Record<string, string>;
    let value = dict[key] ?? fallback[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        value = value.replaceAll(`{${k}}`, String(v));
      }
    }
    return value;
  };
}

/**
 * Build a locale-aware path.
 *
 * With `prefixDefaultLocale: false` (our config), default-locale paths have no
 * prefix and non-default locales are prefixed with `/<lang>`.
 *
 * Pass paths without the site base (e.g. `/proyectos/01-horario-maker`).
 * The returned path also omits the base; combine with `import.meta.env.BASE_URL`
 * (or Astro's URL helpers) where you build links.
 */
export function translatePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '' ? '/' : clean;

  if (lang === defaultLang) return normalized;
  // Avoid double-prefixing if the path already starts with the locale.
  const prefix = `/${lang}`;
  if (normalized === prefix) return `${prefix}/`;
  if (normalized.startsWith(`${prefix}/`)) return normalized;
  return normalized === '/' ? `${prefix}/` : `${prefix}${normalized}`;
}

/** Convenience: returns a function that localizes paths for a fixed locale. */
export function useTranslatedPath(lang: Lang) {
  return (path: string) => translatePath(path, lang);
}

/**
 * Remove a locale prefix from a pathname (no base stripping). Useful when
 * switching language while preserving the current page.
 */
export function stripLangFromPath(path: string): string {
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return path.startsWith('/') ? path : `/${path}`;
}

/**
 * Given a URL, return the equivalent path for `targetLang` (without the site base).
 * Handles the case where the base is present in the URL pathname.
 */
export function getLocalizedPathname(url: URL, targetLang: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  let pathname = url.pathname;

  // Strip base prefix if present.
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    pathname = pathname.slice(base.length) || '/';
  }

  const bare = stripLangFromPath(pathname);
  return translatePath(bare, targetLang);
}

/** Locale to BCP 47 tag for date/number formatting. */
export const localeToBCP47: Record<Lang, string> = {
  es: 'es-ES',
  en: 'en-US',
};

/** Format a date using the locale's convention. */
export function formatDate(
  date: Date,
  lang: Lang,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
): string {
  return new Intl.DateTimeFormat(localeToBCP47[lang], options).format(date);
}
