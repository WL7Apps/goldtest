import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search dealer..."
        className="bg-dark-800 text-slate-300 text-sm rounded-lg pl-8 pr-8 py-2 border border-dark-700 focus:outline-none focus:border-gold-600 w-44 placeholder:text-slate-600"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
