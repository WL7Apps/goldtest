export const formatCurrency = (n, decimals = 2) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);

export const formatPercent = (n, decimals = 2) =>
  `${n >= 0 ? '+' : ''}${n.toFixed(decimals)}%`;

export const formatWeight = (oz) =>
  oz >= 32 ? `${(oz / 32.15).toFixed(2)} kg` : `${oz} oz`;
