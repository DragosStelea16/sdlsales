// Worker mic în fața site-ului static. Răspunde doar la /api/curs (cursul EUR/RON de la BNR);
// restul cererilor sunt servite direct din ./dist (vezi run_worker_first în wrangler.jsonc).
const BNR_URL = 'https://www.bnr.ro/nbrfxrates.xml';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/curs') return curs(request, ctx);
    return env.ASSETS.fetch(request);
  },
};

async function curs(request, ctx) {
  const cache = caches.default;
  const key = new Request(new URL('/api/curs', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  let body;
  try {
    const res = await fetch(BNR_URL, { cf: { cacheTtl: 3600 } });
    const xml = await res.text();
    const date = xml.match(/<Cube date="([^"]+)"/)?.[1];
    const eur = parseFloat(xml.match(/<Rate currency="EUR">([\d.]+)<\/Rate>/)?.[1] ?? '');
    if (!date || !eur) throw new Error('format BNR necunoscut');
    body = { eur, date, source: 'BNR' };
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 502, headers: { 'cache-control': 'no-store' } });
  }
  // BNR publică un curs nou în fiecare zi lucrătoare în jurul orei 13:00; păstrăm răspunsul o oră.
  const out = Response.json(body, { headers: { 'cache-control': 'public, max-age=3600' } });
  ctx.waitUntil(cache.put(key, out.clone()));
  return out;
}
