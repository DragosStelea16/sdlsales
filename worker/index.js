// Worker mic în fața site-ului static. Răspunde doar la /api/curs (cursul EUR/RON de la BNR) și la
// /api/oferta (formularul de cerere ofertă de pe paginile de produs);
// restul cererilor sunt servite direct din ./dist (vezi run_worker_first în wrangler.jsonc).
const BNR_URLS = ['https://www.bnr.ro/nbrfxrates.xml', 'https://bnr.ro/nbrfxrates.xml', 'https://curs.bnr.ro/nbrfxrates.xml'];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/curs') return curs(request, ctx);
    if (url.pathname === '/api/oferta') return oferta(request, env);
    return env.ASSETS.fetch(request);
  },
};

async function curs(request, ctx) {
  const cache = caches.default;
  const key = new Request(new URL('/api/curs', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  let body;
  const errors = [];
  for (const u of BNR_URLS) {
    try {
      const res = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; sdlsales.ro curs)' }, cf: { cacheTtl: 3600 } });
      if (!res.ok) throw new Error(`${u}: HTTP ${res.status}`);
      const xml = await res.text();
      const date = xml.match(/<Cube date="([^"]+)"/)?.[1];
      const eur = parseFloat(xml.match(/<Rate currency="EUR">([\d.]+)<\/Rate>/)?.[1] ?? '');
      if (!date || !eur) throw new Error(`${u}: format necunoscut`);
      body = { eur, date, source: 'BNR' };
      break;
    } catch (e) {
      errors.push(String(e));
    }
  }
  if (!body) return Response.json({ error: errors }, { status: 502, headers: { 'cache-control': 'no-store' } });
  // BNR publică un curs nou în fiecare zi lucrătoare în jurul orei 13:00; păstrăm răspunsul o oră.
  const out = Response.json(body, { headers: { 'cache-control': 'public, max-age=3600' } });
  ctx.waitUntil(cache.put(key, out.clone()));
  return out;
}

// Formularul de cerere ofertă. Emailul pleacă prin Cloudflare Email Service (legătura EMAIL din wrangler.jsonc)
// către adresa Gmail în care ajunge și contact@sdlsales.ro. Reply-To = emailul clientului, dacă l-a lăsat.
const OFERTA_FROM = { email: 'formular@sdlsales.ro', name: 'Formular sdlsales.ro' };
const OFERTA_TO = 'sdlsalesgroup@gmail.com';
const FIELDS = [
  ['produs', 'Produs', 150, true],
  ['varianta', 'Variantă', 150, false],
  ['cantitate', 'Cantitate', 100, true],
  ['localitate', 'Localitate', 100, true],
  ['nume', 'Nume', 100, true],
  ['telefon', 'Telefon', 30, true],
  ['email', 'Email', 150, false],
  ['mesaj', 'Mesaj', 2000, false],
];

async function oferta(request, env) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const reply = (ok, error, status = ok ? 200 : 400) =>
    wantsJson
      ? Response.json({ ok, error }, { status, headers: { 'cache-control': 'no-store' } })
      : ok
        ? Response.redirect(new URL('/cerere-trimisa/', request.url).toString(), 303)
        : new Response(
            `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Cererea nu a fost trimisă</title>` +
              `<p style="font:17px system-ui;max-width:40em;margin:40px auto;padding:0 20px">${error}<br><br>` +
              `Ne puteți suna la <a href="tel:0769298217">0769 298 217</a> sau scrie la <a href="mailto:contact@sdlsales.ro">contact@sdlsales.ro</a>.<br><br><a href="javascript:history.back()">Înapoi</a></p>`,
            { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
          );

  if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
  // Doar de pe site-ul nostru (browserele trimit Origin la POST).
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return reply(false, 'Cerere refuzată.', 403);

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(false, 'Formular invalid.');
  }
  // Câmp ascuns pe care doar roboții îl completează: le răspundem „ok” fără să trimitem nimic.
  if (String(form.get('website') || '').trim()) return reply(true);

  const data = {};
  for (const [key, label, max, required] of FIELDS) {
    const v = String(form.get(key) || '').trim().replace(/\r\n?/g, '\n');
    if (required && !v) return reply(false, `Completați câmpul „${label}”.`);
    if (v.length > max) return reply(false, `Câmpul „${label}” e prea lung.`);
    data[key] = key === 'mesaj' ? v : v.replace(/\s+/g, ' ');
  }
  if (data.telefon.replace(/\D/g, '').length < 9) return reply(false, 'Numărul de telefon nu pare complet.');
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply(false, 'Adresa de email nu pare corectă.');

  if (!env.EMAIL) return reply(false, 'Trimiterea emailului nu este configurată.', 503);
  const text =
    FIELDS.filter(([k]) => data[k]).map(([k, label]) => (k === 'mesaj' ? `\n${label}:\n${data[k]}` : `${label}: ${data[k]}`)).join('\n') +
    `\n\nTrimis de pe ${request.headers.get('referer') || 'sdlsales.ro'}`;
  try {
    await env.EMAIL.send({
      from: OFERTA_FROM,
      to: OFERTA_TO,
      ...(data.email && { replyTo: data.email }),
      subject: `Cerere ofertă: ${data.produs}, ${data.cantitate}, ${data.localitate}`.slice(0, 200),
      text,
    });
  } catch (e) {
    console.error('oferta: send failed', e?.code, String(e));
    return reply(false, 'Nu am putut trimite cererea.', 502);
  }
  return reply(true);
}
