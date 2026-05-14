import { ExternalLink, PackageX } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import PremiumBadge from './PremiumBadge';
import BestDealBadge from './BestDealBadge';

export default function PriceRow({ row }) {
  const { dealer, product, displayPrice, meltValue, premiumDollars, premiumPercent, inStock, isBestPrice, isBestPremium } = row;

  return (
    <tr
      className={`border-b border-dark-800 transition-colors
        ${isBestPrice ? 'border-l-4 border-l-gold-400 bg-dark-900' : 'odd:bg-dark-950 even:bg-dark-900'}
        ${!inStock ? 'opacity-40' : 'hover:bg-dark-800/50'}
      `}
    >
      {/* Dealer */}
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: dealer.accentColor }}
          />
          <span className="text-slate-200 font-medium text-sm">{dealer.name}</span>
        </div>
        {(isBestPrice || isBestPremium) && (
          <div className="flex gap-1 mt-1 ml-4">
            {isBestPrice && <BestDealBadge type="price" />}
            {isBestPremium && !isBestPrice && <BestDealBadge type="premium" />}
          </div>
        )}
      </td>

      {/* Product */}
      <td className="px-4 py-3 text-slate-400 text-sm whitespace-nowrap">
        {product.name}
      </td>

      {/* Price */}
      <td className="px-4 py-3 whitespace-nowrap">
        <span className="font-mono font-semibold text-gold-300 text-sm">
          {formatCurrency(displayPrice)}
        </span>
      </td>

      {/* Melt Value */}
      <td className="px-4 py-3 whitespace-nowrap">
        <span className="font-mono text-slate-500 text-sm">{formatCurrency(meltValue)}</span>
      </td>

      {/* Premium */}
      <td className="px-4 py-3 whitespace-nowrap">
        <PremiumBadge premiumDollars={premiumDollars} premiumPercent={premiumPercent} />
      </td>

      {/* Stock */}
      <td className="px-4 py-3 whitespace-nowrap">
        {inStock ? (
          <span className="text-emerald-400 text-xs font-medium">In Stock</span>
        ) : (
          <span className="flex items-center gap-1 text-slate-600 text-xs">
            <PackageX size={12} /> Out of Stock
          </span>
        )}
      </td>

      {/* Buy */}
      <td className="px-4 py-3 whitespace-nowrap">
        <a
          href={dealer.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors
            ${inStock
              ? 'bg-gold-600 hover:bg-gold-500 text-dark-950 cursor-pointer'
              : 'bg-dark-800 text-slate-600 cursor-not-allowed pointer-events-none'
            }`}
          onClick={!inStock ? (e) => e.preventDefault() : undefined}
        >
          Buy <ExternalLink size={10} />
        </a>
      </td>
    </tr>
  );
}
