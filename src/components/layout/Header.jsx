import SpotPriceTicker from '../ui/SpotPriceTicker';

export default function Header({ spotPrice }) {
  return (
    <header
      className="sticky top-0 z-10 bg-dark-900/95 backdrop-blur-sm border-b border-dark-800"
      style={{ borderBottom: '1px solid', borderImage: 'linear-gradient(to right, transparent, #d97706 30%, #d97706 70%, transparent) 1' }}
    >
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-gold-600 flex items-center justify-center shrink-0">
            <span className="text-dark-950 font-bold text-sm">Au</span>
          </div>
          <div>
            <div className="font-semibold text-gold-300 leading-tight">GoldCompare</div>
            <div className="text-xs text-slate-500 leading-tight">Dealer Price Tracker</div>
          </div>
        </div>

        {spotPrice && (
          <SpotPriceTicker
            pricePerOz={spotPrice.pricePerOz}
            currency={spotPrice.currency}
            asOf={spotPrice.asOf}
          />
        )}

        <div className="hidden md:flex items-center gap-1 text-xs text-slate-500 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
          <span>Mock data · not financial advice</span>
        </div>
      </div>
    </header>
  );
}
