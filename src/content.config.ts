import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un fișier Markdown pe produs, în src/content/products/. Numele fișierului devine adresa: /produse/<nume-fisier>/
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    category: z.string(),                        // ex. „Acoperișuri"
    summary: z.string(),                         // o frază, apare în listă și sub titlu
    image: z.string(),                           // cale din public/, ex. /images/produs.jpg
    gallery: z.array(z.string()).default([]),    // poze suplimentare
    specs: z.array(z.tuple([z.string(), z.string()])).default([]), // [eticheta, valoarea]
    docs: z.array(z.tuple([z.string(), z.string()])).default([]),  // [eticheta, /fise/fisier.pdf]
    price: z.string().optional(),                // ex. „de la 120 lei"; lipsă = nu apare
    order: z.number().default(100),              // ordinea pe prima pagină (mic = primul)
    draft: z.boolean().default(false),
  }),
});

export const collections = { products };
