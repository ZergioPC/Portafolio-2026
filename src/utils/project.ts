import { defaultLang, translatePath, type Lang } from '@/i18n';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Resuelve rutas absolutas de `public/` respetando el `base` de GitHub Pages. */
export function resolveAssetUrl(path: string | undefined | null): string {
  if (!path) return '';

  const value = path.trim();
  if (!value) return '';

  if (
    /^(https?:)?\/\//i.test(value) ||
    /^(data|blob):/i.test(value) ||
    value.startsWith('#') ||
    value.startsWith('mailto:')
  ) {
    return value;
  }

  if (BASE && (value === BASE || value.startsWith(`${BASE}/`))) {
    return value;
  }

  return `${BASE}${value.startsWith('/') ? value : `/${value}`}`;
}

/** Convierte un tag legible en una clave estable para filtros y URLs. */
export function normalizeTag(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/#/g, ' sharp')
    .replace(/\+\+/g, ' pp')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Build a locale-aware internal href including the site base. */
export function localizeHref(path: string, lang: Lang = defaultLang): string {
  return `${BASE}${translatePath(path, lang)}`;
}

/** URL de una página individual de proyecto. */
export function projectHref(id: string, lang: Lang = defaultLang): string {
  return `${BASE}${translatePath(`/proyectos/${encodeURIComponent(id)}`, lang)}`;
}

/** URL del buscador con un tag preseleccionado. */
export function tagHref(tag: string, lang: Lang = defaultLang): string {
  const key = normalizeTag(tag);
  return `${BASE}${translatePath('/proyectos', lang)}?tag=${encodeURIComponent(key)}`;
}
