// Toate datele generale ale site-ului, într-un singur loc. Înlocuiește valorile PLACEHOLDER înainte de lansare.
export const SITE = {
  brand: 'NUME MARCĂ',                       // PLACEHOLDER: numele mărcii / producătorului
  initials: 'M',                             // PLACEHOLDER: litera din logo
  tagline: 'PLACEHOLDER: produse fabricate în România',
  description: 'PLACEHOLDER: o frază pentru Google și pentru previzualizarea linkurilor.',
  domain: 'domeniu-nou.ro',                  // PLACEHOLDER: și în astro.config.mjs și wrangler.jsonc
  email: 'contact@domeniu-nou.ro',           // PLACEHOLDER
  phone: '+40 700 000 000',                  // PLACEHOLDER: lasă '' ca să nu apară
  whatsapp: '40700000000',                   // PLACEHOLDER: număr fără + și spații; lasă '' ca să nu apară
  company: 'PLACEHOLDER SRL · CUI RO00000000 · J00/0000/2026 · Localitate, județ', // date firmă (obligatorii legal în subsol)
};
