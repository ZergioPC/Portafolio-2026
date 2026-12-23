import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.mdx',
    // El id incluye el idioma (`es/...`, `en/...`) para que no colisionen
    // las entradas con el mismo `slug` en el frontmatter.
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ''),
  }),
  schema: z.object({
    // Derivado de la carpeta (`es/` o `en/`) en `src/i18n/projects.ts`.
    translationStatus: z.enum(['full', 'partial']).default('full'),
    titulo: z.string().trim().min(1),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El slug solo puede usar letras minúsculas, números y guiones.')
      .optional(),
    resumen: z.string().trim().min(1),
    descripcion: z.string().trim().optional(),
    tags: z.array(z.string().trim().min(1)).default([]),
    fecha: z.coerce.date().optional(),
    imagen: z.string().optional(),
    estado: z.string().trim().optional(),
    destacado: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
