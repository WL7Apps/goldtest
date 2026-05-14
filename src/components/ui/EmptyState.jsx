import { Search } from 'lucide-react';

export default function EmptyState({ onClear }) {
  return (
    <tr>
      <td colSpan={8} className="py-16 text-center">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Search size={36} strokeWidth={1.5} />
          <p className="text-lg font-medium text-slate-400">No results found</p>
          <p className="text-sm">Try adjusting your filters or search query.</p>
          <button
            onClick={onClear}
            className="mt-2 px-4 py-1.5 rounded-full text-sm bg-dark-800 text-gold-400 hover:bg-dark-700 transition-colors cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      </td>
    </tr>
  );
}
