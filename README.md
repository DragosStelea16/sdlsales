# Site de produse (PLACEHOLDER: domeniu-nou.ro)

Site static construit cu Astro, găzduit pe Cloudflare Workers. Fără CMS: conținutul e în fișiere Markdown. Fiecare commit pe `main` publică automat.

## De completat înainte de lansare

Caută `PLACEHOLDER` (`grep -rn PLACEHOLDER src public astro.config.mjs wrangler.jsonc`):

- `src/site.ts`: marcă, email, telefon, WhatsApp, datele firmei din subsol
- `astro.config.mjs` și `wrangler.jsonc`: domeniul și numele Worker-ului
- `src/pages/index.astro`: textele primei pagini (titlu, despre, contact)
- `src/content/products/*.md`: câte un fișier pe produs; pozele în `public/images/`
- `src/components/Mark.astro`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og.png`: logo și iconițe
- `src/styles/global.css`: culorile (în `:root`)

## Lucru local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # generează ./dist
```

## Produs nou

Creează `src/content/products/nume-produs.md` (adresa devine `/produse/nume-produs/`):

```markdown
---
name: Numele produsului
summary: O frază despre produs.
image: /images/nume-produs.jpg
gallery: [/images/nume-produs-2.jpg]
specs:
  - [Material, Lemn de stejar]
  - [Dimensiuni, 40 x 30 cm]
price: de la 250 lei
order: 1
---
Descrierea produsului.
```

`draft: true` ascunde produsul.
