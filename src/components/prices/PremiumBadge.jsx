import { formatCurrency, formatPercent } from '../../utils/formatters';

export default function PremiumBadge({ premiumDollars, premiumPercent }) {
  const color =
    premiumPercent < 3 ? 'text-emerald-400' :
    premiumPercent < 6 ? 'text-amber-400' :
    'text-red-400';

  return (
    <span className={`font-mono text-sm ${color}`}>
      {formatCurrency(premiumDollars)} ({formatPercent(premiumPercent)})
    </span>
  );
}
