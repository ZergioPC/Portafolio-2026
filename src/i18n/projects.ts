import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, languages, type Lang } from './ui';

/** Remove the site `base` and any locale prefix from a pathname. */
export function stripLocaleFromPath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  let path = pathname;
  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || '/';
  }
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    segments.shift();
  }
  return segments.length > 0 ? `/${segments.join('/')}` : '/';
}

export type ProjectEntry = CollectionEntry<'projects'>;

/** Locale inferred from the content folder (`es/` or `en/`). */
export function getProjectLocale(id: string): Lang {
  const first = id.split('/')[0];
  return first in languages ? (first as Lang) : defaultLang;
}

/** Canonical slug shared across locales (`en/01-horario-maker` -> `01-horario-maker`). */
export function projectSlug(id: string): string {
  return id.split('/').slice(1).join('/') || id;
}

/** Content collection entry id for a given canonical slug and locale. */
export function projectEntryId(slug: string, lang: Lang): string {
  return `${lang}/${slug}`;
}

/** All projects for a locale, sorted newest-first. */
export async function getProjectsForLocale(lang: Lang): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', (entry) => getProjectLocale(entry.id) === lang);
  return entries.sort((a, b) => {
    const da = a.data.fecha ? new Date(a.data.fecha).valueOf() : 0;
    const db = b.data.fecha ? new Date(b.data.fecha).valueOf() : 0;
    return db - da;
  });
}
