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
    faq: z.array(z.tuple([z.string(), z.string()])).default([]),   // [întrebarea, răspunsul]; apar la finalul paginii și în Google
    price: z.string().optional(),                // ex. „de la 120 lei"; lipsă = nu apare
    seoTitle: z.string().optional(),             // titlul din Google (fără numele firmei); lipsă = name
    seoDescription: z.string().optional(),       // textul de sub titlu în Google; lipsă = summary
    order: z.number().default(100),              // ordinea pe prima pagină (mic = primul)
    draft: z.boolean().default(false),
  }),
});

// Un fișier Markdown pe articol, în src/content/blog/. Numele fișierului devine adresa: /blog/<nume-fisier>/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),                         // 1–2 fraze, apare în listă și în Google
    date: z.coerce.date(),                       // data publicării, ex. 2026-12-14
    category: z.string().default('Povești de succes'),
    image: z.string().optional(),                // cale din public/, ex. /images/blog/poza.jpg
    imageAlt: z.string().optional(),
    product: z.string().optional(),              // id-ul produsului legat, ex. geotextil-mtg-gtx
    ctaTitle: z.string().default('Ai o lucrare asemănătoare?'),  // titlul casetei de contact de la final
    ctaText: z.string().default('Spune-ne ce ai de făcut, cantitatea aproximativă și localitatea. Îți răspundem rapid cu o ofertă completă.'),
    draft: z.boolean().default(false),           // true = nu apare pe site
  }),
});

export const collections = { products, blog };
