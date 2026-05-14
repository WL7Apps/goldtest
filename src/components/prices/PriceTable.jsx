import PriceRow from './PriceRow';
import LoadingSkeleton from '../ui/LoadingSkeleton';
import EmptyState from '../ui/EmptyState';

const columns = [
  { label: 'Dealer',      width: 'w-40' },
  { label: 'Product',     width: 'w-56' },
  { label: 'Price',       width: 'w-28' },
  { label: 'Melt Value',  width: 'w-28' },
  { label: 'Premium',     width: 'w-44' },
  { label: 'Stock',       width: 'w-24' },
  { label: '',            width: 'w-16' },
];

export default function PriceTable({ rows, isLoading, onClearFilters }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-dark-800">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="bg-dark-900 border-b border-dark-800">
            {columns.map((col) => (
              <th
                key={col.label}
                className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 ${col.width}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <LoadingSkeleton />
          ) : rows.length === 0 ? (
            <EmptyState onClear={onClearFilters} />
          ) : (
            rows.map((row) => <PriceRow key={row.id} row={row} />)
          )}
        </tbody>
      </table>
    </div>
  );
}
