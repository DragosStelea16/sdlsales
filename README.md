# Site SDL Sales Group (PLACEHOLDER: domeniul final, provizoriu sdlsales.ro)

Site static construit cu Astro, găzduit pe Cloudflare Workers. Fără CMS: conținutul e în fișiere Markdown. Fiecare commit pe `main` publică automat.

## De completat înainte de lansare

Caută `PLACEHOLDER` (`grep -rn PLACEHOLDER src public astro.config.mjs wrangler.jsonc`):

- `src/site.ts`: email, telefon, WhatsApp (încă PLACEHOLDER)
- `astro.config.mjs` și `wrangler.jsonc`: domeniul și numele Worker-ului
- `src/pages/index.astro`: textele primei pagini (titlu, despre, contact)
- `src/content/products/*.md`: câte un fișier pe produs; pozele în `public/images/`
- `public/images/logo-sdl-icon.png`, `public/favicon.png`, `public/apple-touch-icon.png`, `public/og.png`: logo și iconițe
- `public/fise/`: fișele tehnice PDF descărcabile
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

## Formularul de cerere ofertă

Pe fiecare pagină de produs (`src/components/QuoteForm.astro`). Trimite la `/api/oferta` (`worker/index.js`), care trimite emailul prin Cloudflare Email Service către `sdlsalesgroup@gmail.com` (legătura `send_email` din `wrangler.jsonc`), de pe `formular@sdlsales.ro`. Domeniul trebuie activat o dată pentru trimitere: Cloudflare > Email Service > Email Sending > sdlsales.ro.
