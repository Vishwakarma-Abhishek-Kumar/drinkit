import { Check, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '@/data/categories';
import { BRANDS, PRODUCTS } from '@/data/products';
import { cn } from '@/utils/format';
import { ProductImage } from '../product/ProductImage';
import type { useListingParams } from './useListingParams';

type Listing = ReturnType<typeof useListingParams>;

export const PRICE_PRESETS = [
  { label: 'Under ₹50', min: undefined, max: 49 },
  { label: '₹50 – ₹99', min: 50, max: 99 },
  { label: '₹100 – ₹199', min: 100, max: 199 },
  { label: '₹200 & above', min: 200, max: undefined },
] as const;

export function FiltersPanel({ listing, showCategories = true }: { listing: Listing; showCategories?: boolean }) {
  const { query, update, toggleBrand } = listing;
  const [brandSearch, setBrandSearch] = useState('');
  const [min, setMin] = useState(query.minPrice?.toString() ?? '');
  const [max, setMax] = useState(query.maxPrice?.toString() ?? '');

  useEffect(() => {
    setMin(query.minPrice?.toString() ?? '');
    setMax(query.maxPrice?.toString() ?? '');
  }, [query.minPrice, query.maxPrice]);

  const brandCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PRODUCTS) {
      if (query.category !== 'all' && p.category !== query.category) continue;
      counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1);
    }
    return counts;
  }, [query.category]);

  const brands = BRANDS.filter((b) => (brandCounts.get(b) ?? 0) > 0 || query.brands?.includes(b)).filter((b) =>
    b.toLowerCase().includes(brandSearch.trim().toLowerCase()),
  );

  const applyCustom = () => update({ min: min || null, max: max || null });

  return (
    <div className="space-y-6">
      {showCategories && (
        <section>
          <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wider">Category</h3>
          <ul className="space-y-0.5">
            {CATEGORIES.map((c) => {
              const active = query.category === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => update({ category: c.id, brand: null })}
                    className={cn(
                      'relative flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-sm transition',
                      active ? 'bg-fresh-50 font-extrabold' : 'font-medium text-ink-soft hover:bg-surface',
                    )}
                  >
                    {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-fresh" />}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: c.bg }}>
                      <ProductImage visual={c.visual} alt="" shadow={false} className="h-8 w-8" />
                    </span>
                    {c.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section>
        <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wider">Price</h3>
        <div className="flex flex-wrap gap-2">
          {PRICE_PRESETS.map((p) => {
            const active = query.minPrice === p.min && query.maxPrice === p.max;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => update(active ? { min: null, max: null } : { min: p.min?.toString() ?? null, max: p.max?.toString() ?? null })}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-bold transition',
                  active ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink/40',
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            applyCustom();
          }}
        >
          <input value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ''))} placeholder="Min ₹" inputMode="numeric" aria-label="Minimum price" className="h-9 w-full rounded-lg border border-line px-2 text-sm outline-none focus:border-ink/40" />
          <span className="text-muted">–</span>
          <input value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ''))} placeholder="Max ₹" inputMode="numeric" aria-label="Maximum price" className="h-9 w-full rounded-lg border border-line px-2 text-sm outline-none focus:border-ink/40" />
          <button type="submit" className="h-9 shrink-0 rounded-lg bg-ink px-3 text-xs font-bold text-white">
            Go
          </button>
        </form>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wider">Brand</h3>
        <label className="mb-2 flex h-9 items-center gap-2 rounded-lg border border-line px-2.5 focus-within:border-ink/40">
          <Search className="h-4 w-4 text-muted" />
          <input value={brandSearch} onChange={(e) => setBrandSearch(e.target.value)} placeholder="Search brands" aria-label="Search brands" className="w-full bg-transparent text-sm outline-none" />
        </label>
        <ul className="max-h-72 space-y-0.5 overflow-y-auto pr-1">
          {brands.map((b) => {
            const checked = query.brands?.includes(b) ?? false;
            return (
              <li key={b}>
                <button type="button" role="checkbox" aria-checked={checked} onClick={() => toggleBrand(b)} className="flex w-full items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left text-sm hover:bg-surface">
                  <span className={cn('grid h-5 w-5 place-items-center rounded-md border-2 transition', checked ? 'border-fresh bg-fresh text-white' : 'border-line')}>
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="flex-1 font-medium">{b}</span>
                  <span className="text-xs text-muted">{brandCounts.get(b) ?? 0}</span>
                </button>
              </li>
            );
          })}
          {brands.length === 0 && <li className="px-1.5 py-2 text-sm text-muted">No brands match “{brandSearch}”.</li>}
        </ul>
      </section>
    </div>
  );
}
