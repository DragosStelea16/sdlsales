// T-GUARD UP: prețuri în lei pe rolă de 75 m², fără TVA (ca pe OLX). Euro se calculează pe pagină la cursul
// BNR al zilei. Dacă schimbi un preț aici, schimbă-l și în tabelul din
// src/content/products/folie-anticondens-t-guard-up.md.
export const TGUARD = [
  [100, 149], [120, 169], [130, 183], [140, 210], [150, 223], [160, 230], [170, 238], [200, 264], [220, 285],
].map(([g, lei]) => ({ name: `T-GUARD UP ${g}`, grams: g, rollM2: 75, lei }));

// Geotextil MTG-GTX: prețuri în lei pe m², fără TVA (ca pe OLX). Euro se calculează pe pagină la cursul BNR al zilei.
// Dacă schimbi un preț aici, schimbă-l și în tabelul din src/content/products/geotextil-mtg-gtx.md.
export const GEOTEXTIL = [
  [110, 100, 1.71],
  [130, 100, 1.87],
  [150, 100, 2.04],
  [200, 100, 2.49],
  [250, 75, 3.07],
  [300, 75, 3.87],
  [350, 75, 4.64],
  [400, 75, 5.12],
  [500, 75, 6.33],
  [550, 75, 7.15],
  [600, 60, 7.78],
  [700, 60, 9.08],
  [800, 60, 10.38],
  [900, 50, 11.68],
  [1000, 50, 12.67],
  [1100, 50, 14.27],
].map(([g, roll, lei]) => ({ name: `MTG-GTX-${g}`, grams: g, rollLength: roll, leiPerM2: lei }));

// Lățimi de rolă disponibile pentru geotextil (m)
export const GEOTEXTIL_WIDTHS = [1.5, 2, 3, 4];

// Panouri: prețuri în euro pe bucată, fără TVA, cu +2% față de lista furnizorului.
export const PANOURI = {
  sizes: [
    { name: '2400 × 560 mm', w: 0.56, h: 2.4 },
    { name: '1190 × 560 mm', w: 0.56, h: 1.19 },
    { name: '560 × 560 mm', w: 0.56, h: 0.56 },
  ],
  // prețuri pe bucată, în ordinea dimensiunilor de mai sus
  finishes: [
    { name: 'Stejar natur', prices: [36.41, 19.28, 10.10] },
    { name: 'Stejar gri', prices: [36.41, 21.01, 11.83] },
    { name: 'Negru mat', prices: [38.86, 21.32, 11.32] },
    { name: 'Negru leather', prices: [52.94, 29.89, 16.32] },
    { name: 'Bronz metal', prices: [48.96, 29.38, 17.14] },
  ],
};
