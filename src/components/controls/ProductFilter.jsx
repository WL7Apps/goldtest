import { products } from '../../data/products';

const ALL = { id: 'all', name: 'All Products' };
const items = [ALL, ...products];

export default function ProductFilter({ selectedProduct, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {items.map((p) => {
        const active = selectedProduct === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap
              ${active
                ? 'bg-gold-500 text-dark-950'
                : 'bg-dark-800 text-slate-400 hover:bg-dark-700 hover:text-slate-200'
              }`}
          >
            {p.name}
          </button>
        );
      })}
    </div>
  );
}
