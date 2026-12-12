# new-site (PLACEHOLDER: domain)

Site personal construit cu Astro 7, găzduit pe Cloudflare Workers (static assets). Fiecare commit pe `main` publică automat.
Structura e pornită de la proiectul vladgriguta.com.

## De completat înainte de lansare

Caută `PLACEHOLDER` în proiect (`grep -rn PLACEHOLDER src astro.config.mjs wrangler.jsonc`). Principalele locuri:

- `src/site.ts`: nume, inițiale pentru logo, domeniu, email, linkuri (LinkedIn/GitHub), descrierea RSS
- `astro.config.mjs`: `site` (domeniul)
- `wrangler.jsonc`: numele Worker-ului și cele două domenii (`domeniu` și `www.domeniu`)
- `src/components/Home.astro`: toate textele primei pagini (EN și RO) și portretul (opțional)
- `src/components/Mark.astro`, `public/favicon.svg`, `public/apple-touch-icon.png` (180x180), `public/og.png` (1200x630): logo, iconițe, imaginea pentru linkuri distribuite
- `src/styles/global.css` și linkul de fonturi din `src/layouts/Base.astro`: culori și fonturi

## Lucru local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # generează ./dist
```

## Structură

- `src/content/posts/ro|en/*.md(x)`: articolele, câte un fișier pe limbă, cu același nume
- `src/components/Home.astro`: prima pagină (engleză la `/`, română la `/ro/`)
- `src/components/Post.astro`, `src/pages/[slug].astro`, `src/pages/en/[slug].astro`: paginile de articol
- `src/layouts/Base.astro`, `src/styles/global.css`, `src/components/Mark.astro`: layout, stil și logo
- `wrangler.jsonc`: configurația Cloudflare (servește `./dist`, domeniile proprii)

## Articol nou

**Din editorul vizual:** intră pe [app.pagescms.org](https://app.pagescms.org), loghează-te cu GitHub și alege repo-ul. Articolele noi pornesc ca ciorne; apar pe site când debifezi „Ciornă”. Configurarea e în `.pages.yml`.

**Din cod:** creează `src/content/posts/ro/nume-articol.md` (și opțional varianta din `en/`, cu același nume de fișier) cu `title`, `description`, `date`, `lang` în antet. Numele fișierului devine adresa articolului (română la `/nume-articol/`, engleză la `/en/nume-articol/`). Folosește `.mdx` când articolul importă componente. `draft: true` ascunde articolul.
