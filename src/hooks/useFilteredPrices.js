import { useMemo } from 'react';
import { prices } from '../data/prices';
import { products } from '../data/products';
import { dealers } from '../data/dealers';
import { calculatePremium } from '../utils/premiumCalc';

const productMap = Object.fromEntries(products.map((p) => [p.id, p]));
const dealerMap = Object.fromEntries(dealers.map((d) => [d.id, d]));

export function useFilteredPrices({
  selectedProduct,
  sortBy,
  sortDir,
  paymentMethod,
  inStockOnly,
  searchQuery,
  spotPrice,
}) {
  return useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    // Enrich every price record with computed fields
    const enriched = prices
      .map((p) => {
        const product = productMap[p.productId];
        const dealer = dealerMap[p.dealerId];
        if (!product || !dealer) return null;

        const displayPrice = paymentMethod === 'card' ? p.cardPrice : p.checkPrice;
        const { meltValue, premiumDollars, premiumPercent, premiumPerOz } =
          calculatePremium(displayPrice, spotPrice, product.weightOz);

        return {
          id: p.id,
          dealer,
          product,
          checkPrice: p.checkPrice,
          cardPrice: p.cardPrice,
          displayPrice,
          meltValue,
          premiumDollars,
          premiumPercent,
          premiumPerOz,
          inStock: p.inStock,
          minQty: p.minQty,
          isBestPrice: false,
          isBestPremium: false,
        };
      })
      .filter(Boolean);

    // Apply filters
    let filtered = enriched.filter((row) => {
      if (selectedProduct !== 'all' && row.product.id !== selectedProduct) return false;
      if (inStockOnly && !row.inStock) return false;
      if (query && !row.dealer.name.toLowerCase().includes(query)) return false;
      return true;
    });

    // Mark best price and best premium per product group
    const byProduct = {};
    filtered.forEach((row) => {
      const key = row.product.id;
      if (!byProduct[key]) byProduct[key] = { minPrice: Infinity, minPremium: Infinity };
      if (row.inStock) {
        if (row.displayPrice < byProduct[key].minPrice) byProduct[key].minPrice = row.displayPrice;
        if (row.premiumPercent < byProduct[key].minPremium) byProduct[key].minPremium = row.premiumPercent;
      }
    });

    filtered = filtered.map((row) => {
      const group = byProduct[row.product.id];
      return {
        ...row,
        isBestPrice: row.inStock && row.displayPrice === group?.minPrice,
        isBestPremium: row.inStock && Math.abs(row.premiumPercent - group?.minPremium) < 0.001,
      };
    });

    // Sort
    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'checkPrice':   aVal = a.checkPrice;    bVal = b.checkPrice;    break;
        case 'cardPrice':    aVal = a.cardPrice;      bVal = b.cardPrice;     break;
        case 'premium':      aVal = a.premiumDollars; bVal = b.premiumDollars;break;
        case 'premiumPct':   aVal = a.premiumPercent; bVal = b.premiumPercent;break;
        case 'dealer':       aVal = a.dealer.name;    bVal = b.dealer.name;   break;
        case 'product':      aVal = a.product.name;   bVal = b.product.name;  break;
        default:             aVal = a.checkPrice;     bVal = b.checkPrice;
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [selectedProduct, sortBy, sortDir, paymentMethod, inStockOnly, searchQuery, spotPrice]);
}
