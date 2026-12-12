// Datele generale ale site-ului.
export const SITE = {
  brand: 'SDL Sales Group',
  tagline: 'Folii anticondens, geotextile și panouri fonoabsorbante',
  description: 'SDL Sales Group, Târgu Lăpuș: folii anticondens T-GUARD UP, geotextile MTG-GTX și panouri fonoabsorbante cu lamele din lemn. Cereți ofertă.',
  domain: 'sdlsales.ro',                  // și în astro.config.mjs și wrangler.jsonc
  email: 'contact@sdlsales.ro',           // redirecționat prin Cloudflare Email Routing către sdlsalesgroup@gmail.com
  phone: '0769 298 217',                  // lasă '' ca să nu apară
  whatsapp: '40769298217',                // număr fără + și spații; lasă '' ca să nu apară
  company: {
    name: 'SDL SALES GROUP S.R.L.',
    cui: '54765215',
    regCom: 'J2026034425002',
    address: 'Str. 1 Mai nr. 9B, Târgu Lăpuș, jud. Maramureș',
  },
};
