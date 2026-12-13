import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { Drawer } from '@/components/common/Overlay';
import { EmptyGlass, EmptyState, ErrorState } from '@/components/common/States';
import { FiltersPanel } from '@/components/listing/FiltersPanel';
import { useListingParams } from '@/components/listing/useListingParams';
import { ProductImage } from '@/components/product/ProductImage';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/product/Skeletons';
import { CATEGORIES, CATEGORY_MAP } from '@/data/categories';
import { SECTION_MAP } from '@/data/sections';
import { useAsync } from '@/hooks/useAsync';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { api } from '@/services/api';
import type { SortOption } from '@/types';
import { cn, formatPrice } from '@/utils/format';

const SORT_LABELS: Record<SortOption, string> = {
  popularity: 'Popularity',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  discount: 'Discount',
  newest: 'Newest first',
};

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      type="button"
      onClick={onRemove}
      className="inline-flex items-center gap-1.5 rounded-full bg-ink py-1.5 pl-3 pr-2 text-xs font-bold text-white"
      aria-label={`Remove filter ${label}`}
    >
      {label} <X className="h-3.5 w-3.5" />
    </motion.button>
  );
}

export default function ProductsPage() {
  const listing = useListingParams();
  const { query, update, toggleBrand, clearAll, activeCount } = listing;
  const filterCount = (query.brands?.length ?? 0) + (query.minPrice != null || query.maxPrice != null ? 1 : 0);
  const [drawer, setDrawer] = useState(false);
  const isDesktop = useIsDesktop();
  const { data, loading, error, retry } = useAsync(() => api.getProducts(query), [JSON.stringify(query)]);

  const section = query.section ? SECTION_MAP[query.section] : undefined;
  const title = section?.title ?? (query.q ? `Results for “${query.q}”` : CATEGORY_MAP[query.category ?? 'all'].name);
  const priceLabel =
    query.minPrice != null || query.maxPrice != null
      ? query.minPrice != null && query.maxPrice != null
        ? `${formatPrice(query.minPrice)} – ${formatPrice(query.maxPrice)}`
        : query.minPrice != null
          ? `${formatPrice(query.minPrice)}+`
          : `Up to ${formatPrice(query.maxPrice!)}`
      : null;

  return (
    <div className="mx-auto max-w-[1400px] md:px-5 lg:px-8">
      <div className="flex">
        {/* Category rail: narrow icon rail on mobile, labelled sidebar on desktop */}
        <aside className="no-scrollbar sticky top-14 h-[calc(100vh-56px-64px)] w-[76px] shrink-0 overflow-y-auto border-r border-line bg-white md:top-[84px] md:h-[calc(100vh-84px)] md:w-[236px]" aria-label="Categories">
          <ul>
            {CATEGORIES.map((c) => {
              const active = query.category === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => update({ category: c.id, brand: null, section: null })}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'relative flex w-full flex-col items-center gap-1 px-1.5 py-2.5 text-center transition md:flex-row md:gap-3 md:px-3 md:py-2 md:text-left',
                      active ? 'bg-fresh-50' : 'hover:bg-surface',
                    )}
                  >
                    {active && <motion.span layoutId="rail-active" className="absolute bottom-1 right-0 top-1 w-1 rounded-l bg-fresh md:left-0 md:right-auto md:rounded-l-none md:rounded-r" />}
                    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl md:h-10 md:w-10" style={{ background: c.bg }}>
                      <ProductImage visual={c.visual} alt="" shadow={false} className="h-11 w-11 md:h-9 md:w-9" />
                    </span>
                    <span className={cn('text-[10.5px] leading-tight md:text-sm', active ? 'font-bold text-ink' : 'font-medium text-ink-soft')}>{c.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="min-w-0 flex-1 pb-10">
          <div className="sticky top-14 z-20 border-b border-line bg-white px-3 py-2.5 md:top-[84px] md:px-5 md:py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h1 className="truncate text-[15px] font-bold md:text-lg">{title}</h1>
                <p className="text-[11px] text-muted md:text-xs">{loading ? 'Loading…' : `${data?.length ?? 0} items`}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <label className="relative">
                  <span className="sr-only">Sort by</span>
                  <select
                    value={query.sort}
                    onChange={(e) => update({ sort: e.target.value })}
                    className="h-9 max-w-[132px] appearance-none truncate rounded-lg border border-line bg-white pl-2.5 pr-7 text-xs font-semibold outline-none focus:border-ink/40 md:max-w-none md:text-sm"
                  >
                    {Object.entries(SORT_LABELS).map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px]">▼</span>
                </label>
                <button type="button" onClick={() => setDrawer(true)} className="relative flex h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold md:text-sm">
                  <SlidersHorizontal className="h-4 w-4" /> <span className="hidden sm:inline">Filters</span>
                  {filterCount > 0 && <span className="grid h-4 min-w-4 place-items-center rounded-full bg-fresh px-1 text-[10px] text-white">{filterCount}</span>}
                </button>
              </div>
            </div>

            {activeCount > (query.category !== 'all' ? 1 : 0) && (
              <div className="no-scrollbar mt-2 flex items-center gap-2 overflow-x-auto">
                <AnimatePresence>
                  {section && <Chip key="sec" label={section.title} onRemove={() => update({ section: null })} />}
                  {query.q && <Chip key="q" label={`“${query.q}”`} onRemove={() => update({ q: null })} />}
                  {query.brands?.map((b) => <Chip key={`b-${b}`} label={b} onRemove={() => toggleBrand(b)} />)}
                  {priceLabel && <Chip key="price" label={priceLabel} onRemove={() => update({ min: null, max: null })} />}
                </AnimatePresence>
                <button type="button" onClick={clearAll} className="shrink-0 text-xs font-bold text-berry hover:underline">
                  Clear all
                </button>
              </div>
            )}
          </div>

          <div className="bg-surface p-2.5 md:p-4">
            {error ? (
              <ErrorState onRetry={retry} />
            ) : loading ? (
              <ProductGridSkeleton count={10} />
            ) : data && data.length > 0 ? (
              <ProductGrid products={data} columns="listing" />
            ) : (
              <EmptyState
                icon={<EmptyGlass tone="#FF4D6D" />}
                title="No drinks match these filters"
                message="Try removing a filter or exploring another category."
                actionLabel="Clear all filters"
                onAction={clearAll}
              />
            )}
          </div>
        </div>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} side={isDesktop ? 'right' : 'bottom'} title="Filters" className={isDesktop ? '' : 'h-[85vh]'}>
        <div className="flex items-center justify-between border-b border-line bg-white px-4 py-4">
          <h2 className="text-lg font-extrabold">Filters</h2>
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid h-9 w-9 place-items-center rounded-full hover:bg-surface">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto bg-white p-4">
          <FiltersPanel listing={listing} showCategories={false} />
        </div>
        <div className="pb-safe flex gap-3 border-t border-line bg-white p-3">
          <button type="button" onClick={clearAll} className="h-12 flex-1 rounded-xl border border-ink font-bold">
            Clear all
          </button>
          <button type="button" onClick={() => setDrawer(false)} className="h-12 flex-[2] rounded-xl bg-fresh font-extrabold text-white">
            Show {data?.length ?? 0} results
          </button>
        </div>
      </Drawer>
    </div>
  );
}
