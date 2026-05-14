const options = [
  { value: 'checkPrice|asc',  label: 'Check Price (Low → High)' },
  { value: 'checkPrice|desc', label: 'Check Price (High → Low)' },
  { value: 'cardPrice|asc',   label: 'Card Price (Low → High)' },
  { value: 'premiumPct|asc',  label: 'Premium % (Low → High)' },
  { value: 'premiumPct|desc', label: 'Premium % (High → Low)' },
  { value: 'premium|asc',     label: 'Premium $ (Low → High)' },
  { value: 'dealer|asc',      label: 'Dealer (A → Z)' },
  { value: 'product|asc',     label: 'Product (A → Z)' },
];

export default function SortControl({ sortBy, sortDir, onChange }) {
  const current = `${sortBy}|${sortDir}`;

  const handleChange = (e) => {
    const [by, dir] = e.target.value.split('|');
    onChange(by, dir);
  };

  return (
    <select
      value={current}
      onChange={handleChange}
      className="bg-dark-800 text-slate-300 text-sm rounded-lg px-3 py-2 border border-dark-700 focus:outline-none focus:border-gold-600 cursor-pointer"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
