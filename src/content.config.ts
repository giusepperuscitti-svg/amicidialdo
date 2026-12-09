import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    titolo: z.string(),
    data: z.coerce.date(),
    sommario: z.string().optional(),
    immagine: z.string().optional(),
    bozza: z.boolean().default(false),
  }),
});
export const collections = { news };
