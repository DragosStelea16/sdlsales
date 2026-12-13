// Cursul EUR/RON de la BNR, luat o singură dată pe pagină de la /api/curs (vezi worker/index.js).
export type Curs = { eur: number; date: string };
let p: Promise<Curs | null> | undefined;
export const getCurs = () =>
  (p ??= fetch('/api/curs').then((r) => (r.ok ? r.json() : null)).catch(() => null));

export const fmt = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const parseRo = (s: string) => parseFloat(s.replace(/\./g, '').replace(',', '.'));
export const dataRo = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

// Adaugă conversia lângă prețurile din pagină (etichetele .price și celulele de tabel):
// „N,NN €" primește prețul în lei, iar „N,NN lei" primește prețul în euro.
const convert = (n: number, unit: string, eur: number) => (unit === '€' ? `${fmt(n * eur)} lei` : `${fmt(n / eur)} €`);
export async function addLei() {
  const c = await getCurs();
  if (!c) return;
  document.querySelectorAll<HTMLElement>('.price').forEach((el) => {
    const m = el.textContent?.match(/([\d.]+,\d{2}) (€|lei)(.*)$/);
    if (!m || el.dataset.lei) return;
    el.dataset.lei = '1';
    const lei = document.createElement('span');
    lei.className = 'lei';
    lei.textContent = convert(parseRo(m[1]), m[2], c.eur) + m[3];
    el.append(document.createElement('br'), lei);
  });
  document.querySelectorAll<HTMLElement>('.body td').forEach((td) => {
    const m = td.textContent?.trim().match(/^([\d.]+,\d{2}) (€|lei)$/);
    if (!m || td.dataset.lei) return;
    td.dataset.lei = '1';
    td.insertAdjacentHTML('beforeend', `<br><span class="lei">${convert(parseRo(m[1]), m[2], c.eur)}</span>`);
  });
  document.querySelectorAll<HTMLElement>('[data-curs]').forEach((el) => {
    el.textContent = `Conversia lei / euro este făcută la cursul BNR din ${dataRo(c.date)}: 1 € = ${c.eur.toLocaleString('ro-RO', { maximumFractionDigits: 4 })} lei.`;
  });
}
