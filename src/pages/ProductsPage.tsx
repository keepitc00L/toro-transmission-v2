import React, { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import { ProductCategory, ProductItem, PRODUCTS } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';

interface ProductsPageProps {
  initialCategory: ProductCategory;
  onSelectProduct: (p: ProductItem) => void;
  onOpenQuote: (subject?: string) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Precision & Servo',
  'Worm & Bevel',
  'Extruder & Heavy',
  'Actuators & Linear',
  'Custom & Spares',
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory,
  onSelectProduct,
  onOpenQuote,
}) => {
  const [category, setCategory] = useState<ProductCategory>(initialCategory);
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'grid' | 'table'>('grid');

  React.useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.series.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q)) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-line">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Product Catalogue · {PRODUCTS.length} Series
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.02] text-fg">
              Mechanical power transmission, perfected.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl">
              Explore our complete lineup of precision zero-backlash gearboxes, strain wave
              harmonics, servo planetaries, worm &amp; bevel drives, extruder reducers, actuators,
              and DIN-grade loose gears.
            </p>
          </div>
          <button
            onClick={() => onOpenQuote('Custom Gearbox Selection Assistance')}
            className="btn-pill bg-accent text-white px-6 py-3.5 self-start lg:self-auto"
          >
            <span>Need Sizing Help?</span>
            <ArrowUpRight className="h-4 w-4 arrow-icon" />
          </button>
        </div>

        {/* Search + Filter + View Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 py-7">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const count =
                c === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === c).length;
              const active = category === c;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-invert text-invert border-transparent'
                      : 'bg-surface text-muted border-line hover:border-line-strong hover:text-fg'
                  }`}
                >
                  {c} <span className="opacity-60 ml-1">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-soft" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search series, application..."
                className="w-full rounded-full border border-line bg-surface pl-10 pr-9 py-2.5 text-sm text-fg placeholder:text-soft focus:outline-none focus:border-accent"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-soft hover:text-fg cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center rounded-full border border-line bg-surface p-1 shrink-0">
              <button
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  view === 'grid' ? 'bg-invert text-invert' : 'text-muted hover:text-fg'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView('table')}
                aria-label="Table view"
                className={`h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  view === 'table' ? 'bg-invert text-invert' : 'text-muted hover:text-fg'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-line bg-surface p-16 text-center">
            <h3 className="font-display text-2xl font-medium text-fg">No matching series found</h3>
            <p className="mt-2 text-sm text-muted">
              Try a different keyword or ask our engineers about a custom-built gearbox.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="btn-pill border border-line-strong text-fg px-6 py-2.5"
              >
                Reset Filters
              </button>
              <button
                onClick={() => onOpenQuote(`Custom requirement: ${query}`)}
                className="btn-pill bg-accent text-white px-6 py-2.5"
              >
                Request Custom Unit
              </button>
            </div>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuote={onOpenQuote}
              />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-line text-[11px] font-bold uppercase tracking-widest text-soft">
                  <th className="py-4 px-5">Series</th>
                  <th className="py-4 px-5">Product Name</th>
                  <th className="py-4 px-5">Category</th>
                  <th className="py-4 px-5">Key Feature</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => onSelectProduct(p)}
                    className="hover:bg-subtle/60 transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="product-stage h-12 w-16 rounded-xl p-1 shrink-0 flex items-center justify-center">
                          <img src={p.image} alt={p.series} className="h-full w-full object-contain" />
                        </div>
                        <span className="font-bold text-xs text-accent">{p.series}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <div className="font-display font-medium text-fg">{p.name}</div>
                      <div className="text-xs text-muted">{p.tagline}</div>
                    </td>
                    <td className="py-4 px-5 text-xs text-muted">{p.category}</td>
                    <td className="py-4 px-5 text-xs font-medium text-fg">{p.highlights[0]}</td>
                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuote(`${p.series} — ${p.name}`);
                        }}
                        className="rounded-full border border-line-strong px-4 py-1.5 text-xs font-semibold hover:bg-accent hover:border-accent hover:text-white transition-colors cursor-pointer"
                      >
                        Quote
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
