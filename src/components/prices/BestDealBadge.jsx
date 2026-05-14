import { Star } from 'lucide-react';

export default function BestDealBadge({ type }) {
  const isPrice = type === 'price';
  return (
    <span
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-medium
        ${isPrice ? 'bg-gold-900/60 text-gold-300' : 'bg-emerald-900/60 text-emerald-300'}`}
    >
      <Star size={10} fill="currentColor" />
      {isPrice ? 'Best Price' : 'Low Premium'}
    </span>
  );
}
