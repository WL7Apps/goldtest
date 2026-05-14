import { formatCurrency } from '../../utils/formatters';

export default function SpotPriceTicker({ pricePerOz, currency, asOf }) {
  const date = new Date(asOf).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="flex flex-col items-center">
      <div className="text-xs text-slate-500 uppercase tracking-widest mb-0.5">
        Spot XAU/{currency}
      </div>
      <div className="text-2xl font-semibold font-mono text-gold-300">
        {formatCurrency(pricePerOz)}
        <span className="text-sm text-slate-500 font-normal ml-1">/oz</span>
      </div>
      <div className="text-xs text-slate-600 mt-0.5">as of {date} · Mock Data</div>
    </div>
  );
}
