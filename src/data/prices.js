// spot ~$3342.50/oz — premiums: 1oz coins $100-180, 1oz bars $60-110, fractionals 15-25%, 10oz/1kg tighter per-oz
export const prices = [
  // ── American Gold Eagle 1oz ──
  { id: 'jm-bullion__gold-eagle-1oz',          dealerId: 'jm-bullion',          productId: 'gold-eagle-1oz',        checkPrice: 3459.00, cardPrice: 3562.77, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-eagle-1oz',               dealerId: 'apmex',               productId: 'gold-eagle-1oz',        checkPrice: 3465.47, cardPrice: 3569.94, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-eagle-1oz',          dealerId: 'sd-bullion',          productId: 'gold-eagle-1oz',        checkPrice: 3452.00, cardPrice: 3555.56, inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-eagle-1oz',    dealerId: 'provident-metals',    productId: 'gold-eagle-1oz',        checkPrice: 3470.00, cardPrice: 3574.10, inStock: false, minQty: 1 },
  { id: 'monument-metals__gold-eagle-1oz',     dealerId: 'monument-metals',     productId: 'gold-eagle-1oz',        checkPrice: 3455.25, cardPrice: 3559.11, inStock: true,  minQty: 1 },
  { id: 'bold__gold-eagle-1oz',                dealerId: 'bold-precious-metals', productId: 'gold-eagle-1oz',       checkPrice: 3448.00, cardPrice: 3551.44, inStock: true,  minQty: 1 },

  // ── Canadian Gold Maple Leaf 1oz ──
  { id: 'jm-bullion__gold-maple-1oz',          dealerId: 'jm-bullion',          productId: 'gold-maple-1oz',        checkPrice: 3447.00, cardPrice: 3550.41, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-maple-1oz',               dealerId: 'apmex',               productId: 'gold-maple-1oz',        checkPrice: 3452.83, cardPrice: 3556.41, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-maple-1oz',          dealerId: 'sd-bullion',          productId: 'gold-maple-1oz',        checkPrice: 3440.00, cardPrice: 3543.20, inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-maple-1oz',    dealerId: 'provident-metals',    productId: 'gold-maple-1oz',        checkPrice: 3458.00, cardPrice: 3561.74, inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-maple-1oz',     dealerId: 'monument-metals',     productId: 'gold-maple-1oz',        checkPrice: 3443.50, cardPrice: 3546.81, inStock: true,  minQty: 1 },
  { id: 'bold__gold-maple-1oz',                dealerId: 'bold-precious-metals', productId: 'gold-maple-1oz',       checkPrice: 3438.00, cardPrice: 3541.14, inStock: true,  minQty: 1 },

  // ── American Gold Buffalo 1oz ──
  { id: 'jm-bullion__gold-buffalo-1oz',        dealerId: 'jm-bullion',          productId: 'gold-buffalo-1oz',      checkPrice: 3469.00, cardPrice: 3573.07, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-buffalo-1oz',             dealerId: 'apmex',               productId: 'gold-buffalo-1oz',      checkPrice: 3475.99, cardPrice: 3580.27, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-buffalo-1oz',        dealerId: 'sd-bullion',          productId: 'gold-buffalo-1oz',      checkPrice: 3460.00, cardPrice: 3563.80, inStock: false, minQty: 1 },
  { id: 'provident-metals__gold-buffalo-1oz',  dealerId: 'provident-metals',    productId: 'gold-buffalo-1oz',      checkPrice: 3480.00, cardPrice: 3584.40, inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-buffalo-1oz',   dealerId: 'monument-metals',     productId: 'gold-buffalo-1oz',      checkPrice: 3465.75, cardPrice: 3569.72, inStock: true,  minQty: 1 },
  { id: 'bold__gold-buffalo-1oz',              dealerId: 'bold-precious-metals', productId: 'gold-buffalo-1oz',     checkPrice: 3456.00, cardPrice: 3559.68, inStock: true,  minQty: 1 },

  // ── Gold Krugerrand 1oz ──
  { id: 'jm-bullion__gold-krugerrand-1oz',     dealerId: 'jm-bullion',          productId: 'gold-krugerrand-1oz',   checkPrice: 3443.00, cardPrice: 3546.29, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-krugerrand-1oz',          dealerId: 'apmex',               productId: 'gold-krugerrand-1oz',   checkPrice: 3450.20, cardPrice: 3553.71, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-krugerrand-1oz',     dealerId: 'sd-bullion',          productId: 'gold-krugerrand-1oz',   checkPrice: 3435.00, cardPrice: 3538.05, inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-krugerrand-1oz',dealerId: 'provident-metals',   productId: 'gold-krugerrand-1oz',   checkPrice: 3455.00, cardPrice: 3558.65, inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-krugerrand-1oz',dealerId: 'monument-metals',     productId: 'gold-krugerrand-1oz',   checkPrice: 3438.25, cardPrice: 3541.40, inStock: false, minQty: 1 },
  { id: 'bold__gold-krugerrand-1oz',           dealerId: 'bold-precious-metals', productId: 'gold-krugerrand-1oz',  checkPrice: 3432.00, cardPrice: 3534.96, inStock: true,  minQty: 1 },

  // ── Austrian Gold Philharmonic 1oz ──
  { id: 'jm-bullion__gold-philharmonic-1oz',   dealerId: 'jm-bullion',          productId: 'gold-philharmonic-1oz', checkPrice: 3440.00, cardPrice: 3543.20, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-philharmonic-1oz',        dealerId: 'apmex',               productId: 'gold-philharmonic-1oz', checkPrice: 3447.65, cardPrice: 3551.08, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-philharmonic-1oz',   dealerId: 'sd-bullion',          productId: 'gold-philharmonic-1oz', checkPrice: 3432.00, cardPrice: 3534.96, inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-philharmonic-1oz',dealerId:'provident-metals',  productId: 'gold-philharmonic-1oz', checkPrice: 3450.00, cardPrice: 3553.50, inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-philharmonic-1oz',dealerId:'monument-metals',    productId: 'gold-philharmonic-1oz', checkPrice: 3435.50, cardPrice: 3538.57, inStock: true,  minQty: 1 },
  { id: 'bold__gold-philharmonic-1oz',         dealerId: 'bold-precious-metals', productId: 'gold-philharmonic-1oz',checkPrice: 3428.00, cardPrice: 3530.84, inStock: false, minQty: 1 },

  // ── Gold Bar 1oz ──
  { id: 'jm-bullion__gold-bar-1oz',            dealerId: 'jm-bullion',          productId: 'gold-bar-1oz',          checkPrice: 3405.00, cardPrice: 3507.15, inStock: true,  minQty: 1 },
  { id: 'apmex__gold-bar-1oz',                 dealerId: 'apmex',               productId: 'gold-bar-1oz',          checkPrice: 3412.48, cardPrice: 3514.85, inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-bar-1oz',            dealerId: 'sd-bullion',          productId: 'gold-bar-1oz',          checkPrice: 3398.00, cardPrice: 3499.94, inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-bar-1oz',      dealerId: 'provident-metals',    productId: 'gold-bar-1oz',          checkPrice: 3418.00, cardPrice: 3520.54, inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-bar-1oz',       dealerId: 'monument-metals',     productId: 'gold-bar-1oz',          checkPrice: 3401.25, cardPrice: 3503.29, inStock: true,  minQty: 1 },
  { id: 'bold__gold-bar-1oz',                  dealerId: 'bold-precious-metals', productId: 'gold-bar-1oz',         checkPrice: 3393.00, cardPrice: 3494.79, inStock: true,  minQty: 1 },

  // ── Gold Bar 10oz ──
  { id: 'jm-bullion__gold-bar-10oz',           dealerId: 'jm-bullion',          productId: 'gold-bar-10oz',         checkPrice: 33890.00,cardPrice: 34906.70,inStock: true,  minQty: 1 },
  { id: 'apmex__gold-bar-10oz',                dealerId: 'apmex',               productId: 'gold-bar-10oz',         checkPrice: 33945.00,cardPrice: 34963.35,inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-bar-10oz',           dealerId: 'sd-bullion',          productId: 'gold-bar-10oz',         checkPrice: 33820.00,cardPrice: 34834.60,inStock: false, minQty: 1 },
  { id: 'provident-metals__gold-bar-10oz',     dealerId: 'provident-metals',    productId: 'gold-bar-10oz',         checkPrice: 33980.00,cardPrice: 34999.40,inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-bar-10oz',      dealerId: 'monument-metals',     productId: 'gold-bar-10oz',         checkPrice: 33855.00,cardPrice: 34870.65,inStock: true,  minQty: 1 },
  { id: 'bold__gold-bar-10oz',                 dealerId: 'bold-precious-metals', productId: 'gold-bar-10oz',        checkPrice: 33795.00,cardPrice: 34808.85,inStock: true,  minQty: 1 },

  // ── Gold Bar 1kg ──
  { id: 'jm-bullion__gold-bar-1kg',            dealerId: 'jm-bullion',          productId: 'gold-bar-1kg',          checkPrice: 107350.00,cardPrice: 110570.50,inStock: true,  minQty: 1 },
  { id: 'apmex__gold-bar-1kg',                 dealerId: 'apmex',               productId: 'gold-bar-1kg',          checkPrice: 107480.00,cardPrice: 110704.40,inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-bar-1kg',            dealerId: 'sd-bullion',          productId: 'gold-bar-1kg',          checkPrice: 107220.00,cardPrice: 110436.60,inStock: false, minQty: 1 },
  { id: 'provident-metals__gold-bar-1kg',      dealerId: 'provident-metals',    productId: 'gold-bar-1kg',          checkPrice: 107580.00,cardPrice: 110807.40,inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-bar-1kg',       dealerId: 'monument-metals',     productId: 'gold-bar-1kg',          checkPrice: 107295.00,cardPrice: 110513.85,inStock: true,  minQty: 1 },
  { id: 'bold__gold-bar-1kg',                  dealerId: 'bold-precious-metals', productId: 'gold-bar-1kg',         checkPrice: 107160.00,cardPrice: 110374.80,inStock: true,  minQty: 1 },

  // ── British Gold Sovereign ──
  { id: 'jm-bullion__gold-sovereign',          dealerId: 'jm-bullion',          productId: 'gold-sovereign',        checkPrice: 835.00,  cardPrice: 860.05,  inStock: true,  minQty: 1 },
  { id: 'apmex__gold-sovereign',               dealerId: 'apmex',               productId: 'gold-sovereign',        checkPrice: 840.25,  cardPrice: 865.46,  inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-sovereign',          dealerId: 'sd-bullion',          productId: 'gold-sovereign',        checkPrice: 829.00,  cardPrice: 853.87,  inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-sovereign',    dealerId: 'provident-metals',    productId: 'gold-sovereign',        checkPrice: 843.00,  cardPrice: 868.29,  inStock: false, minQty: 1 },
  { id: 'monument-metals__gold-sovereign',     dealerId: 'monument-metals',     productId: 'gold-sovereign',        checkPrice: 832.50,  cardPrice: 857.48,  inStock: true,  minQty: 1 },
  { id: 'bold__gold-sovereign',                dealerId: 'bold-precious-metals', productId: 'gold-sovereign',       checkPrice: 826.00,  cardPrice: 850.78,  inStock: true,  minQty: 1 },

  // ── 1/10 oz Gold Coin (fractional) ──
  { id: 'jm-bullion__gold-fractional-tenth',   dealerId: 'jm-bullion',          productId: 'gold-fractional-tenth', checkPrice: 388.00,  cardPrice: 399.64,  inStock: true,  minQty: 1 },
  { id: 'apmex__gold-fractional-tenth',        dealerId: 'apmex',               productId: 'gold-fractional-tenth', checkPrice: 392.50,  cardPrice: 404.28,  inStock: true,  minQty: 1 },
  { id: 'sd-bullion__gold-fractional-tenth',   dealerId: 'sd-bullion',          productId: 'gold-fractional-tenth', checkPrice: 384.00,  cardPrice: 395.52,  inStock: true,  minQty: 1 },
  { id: 'provident-metals__gold-fractional-tenth',dealerId:'provident-metals',  productId: 'gold-fractional-tenth', checkPrice: 395.00,  cardPrice: 406.85,  inStock: true,  minQty: 1 },
  { id: 'monument-metals__gold-fractional-tenth',dealerId:'monument-metals',    productId: 'gold-fractional-tenth', checkPrice: 386.50,  cardPrice: 398.10,  inStock: false, minQty: 1 },
  { id: 'bold__gold-fractional-tenth',         dealerId: 'bold-precious-metals', productId: 'gold-fractional-tenth',checkPrice: 381.00,  cardPrice: 392.43,  inStock: true,  minQty: 1 },
];
