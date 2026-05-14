import { useState } from 'react';
import { useSpotPrice } from './hooks/useSpotPrice';
import { useFilteredPrices } from './hooks/useFilteredPrices';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProductFilter from './components/controls/ProductFilter';
import SortControl from './components/controls/SortControl';
import SearchBar from './components/controls/SearchBar';
import PriceTable from './components/prices/PriceTable';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState('all');
  const [sortBy, setSortBy] = useState('checkPrice');
  const [sortDir, setSortDir] = useState('asc');
  const [paymentMethod, setPaymentMethod] = useState('check');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const spotPriceData = useSpotPrice();

  const rows = useFilteredPrices({
    selectedProduct,
    sortBy,
    sortDir,
    paymentMethod,
    inStockOnly,
    searchQuery,
    spotPrice: spotPriceData.pricePerOz,
  });

  const clearFilters = () => {
    setSelectedProduct('all');
    setSortBy('checkPrice');
    setSortDir('asc');
    setInStockOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100">
      <Header spotPrice={spotPriceData} />

      <main className="max-w-screen-xl mx-auto px-4 py-6 space-y-4">
        {/* Product filter pills */}
        <ProductFilter selectedProduct={selectedProduct} onSelect={setSelectedProduct} />

        {/* Controls row */}
        <div className="flex flex-wrap items-center gap-3">
          <SortControl
            sortBy={sortBy}
            sortDir={sortDir}
            onChange={(by, dir) => { setSortBy(by); setSortDir(dir); }}
          />

          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {/* Payment method toggle */}
          <div className="flex rounded-lg overflow-hidden border border-dark-700 text-sm">
            {['check', 'card'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`px-3 py-2 capitalize transition-colors cursor-pointer
                  ${paymentMethod === method
                    ? 'bg-gold-600 text-dark-950 font-semibold'
                    : 'bg-dark-800 text-slate-400 hover:bg-dark-700'
                  }`}
              >
                {method === 'check' ? 'Check/Wire' : 'Credit Card'}
              </button>
            ))}
          </div>

          {/* In-stock toggle */}
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-gold-500 w-4 h-4 cursor-pointer"
            />
            In stock only
          </label>

          <span className="ml-auto text-xs text-slate-600">{rows.length} listings</span>
        </div>

        {/* Price table */}
        <PriceTable
          rows={rows}
          isLoading={false}
          onClearFilters={clearFilters}
        />
      </main>

      <Footer />
    </div>
  );
}
