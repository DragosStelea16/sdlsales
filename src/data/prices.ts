// T-GUARD UP: prețuri în lei pe rolă de 75 m², fără TVA (ca pe OLX). Euro se calculează pe pagină la cursul
// BNR al zilei. Dacă schimbi un preț aici, schimbă-l și în tabelul din
// src/content/products/folie-anticondens-t-guard-up.md.
export const TGUARD = [
  [100, 157], [120, 178], [130, 193], [140, 221], [150, 235], [160, 242], [170, 250], [200, 278], [220, 300],
].map(([g, lei]) => ({ name: `T-GUARD UP ${g}`, grams: g, rollM2: 75, lei }));

// Geotextil și panouri: prețuri în euro, fără TVA, cu +2% față de lista furnizorului. Folosite de calculator.
// Dacă schimbi un preț aici, schimbă-l și în tabelul din fișierul produsului (src/content/products/).
export const GEOTEXTIL = [
  [110, 100, 0.31], [130, 100, 0.35], [150, 100, 0.39], [180, 100, 0.45], [200, 100, 0.49], [220, 100, 0.52],
  [230, 75, 0.53], [250, 75, 0.58], [280, 75, 0.65], [300, 75, 0.69], [330, 75, 0.77], [350, 75, 0.82],
  [400, 75, 0.88], [450, 75, 0.99], [500, 75, 1.10], [550, 75, 1.21], [600, 60, 1.33], [700, 60, 1.54],
  [800, 60, 1.76], [900, 50, 1.98], [1000, 50, 2.20], [1100, 50, 2.43],
].map(([g, roll, price]) => ({ name: `MTG-GTX-${g}`, grams: g, rollLength: roll, pricePerM2: price }));

// Lățimi de rolă disponibile pentru geotextil (m)
export const GEOTEXTIL_WIDTHS = [1.5, 2, 3, 4];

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
