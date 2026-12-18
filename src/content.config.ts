import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.mdx',
  }),
  schema: z.object({
    titulo: z.string().trim().min(1),
    // Si se define, Astro lo usa como `id` de la entrada y como URL final.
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
