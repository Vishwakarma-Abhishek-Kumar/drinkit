import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORY_MAP } from '@/data/categories';
import type { CategoryId, ProductQuery, SortOption } from '@/types';

const SORTS: SortOption[] = ['popularity', 'price-asc', 'price-desc', 'discount', 'newest'];

/** URL search params are the single source of truth for listing filters (shareable + back-button friendly). */
export function useListingParams() {
  const [params, setParams] = useSearchParams();

  const query: ProductQuery = useMemo(() => {
    const cat = params.get('category') as CategoryId | null;
    const sort = params.get('sort') as SortOption | null;
    const min = params.get('min');
    const max = params.get('max');
    return {
      category: cat && CATEGORY_MAP[cat] ? cat : 'all',
      brands: params.get('brand')?.split(',').filter(Boolean) ?? [],
      minPrice: min ? Number(min) : undefined,
      maxPrice: max ? Number(max) : undefined,
      sort: sort && SORTS.includes(sort) ? sort : 'popularity',
      q: params.get('q') ?? undefined,
      section: params.get('section') ?? undefined,
    };
  }, [params]);

  const update = useCallback(
    (patch: Record<string, string | null | undefined>) => {
      const next = new URLSearchParams(params);
      for (const [k, v] of Object.entries(patch)) {
        if (v == null || v === '' || (k === 'category' && v === 'all') || (k === 'sort' && v === 'popularity')) next.delete(k);
        else next.set(k, v);
      }
      setParams(next, { replace: false });
    },
    [params, setParams],
  );

  const toggleBrand = useCallback(
    (brand: string) => {
      const set = new Set(query.brands);
      if (set.has(brand)) set.delete(brand);
      else set.add(brand);
      update({ brand: [...set].join(',') || null });
    },
    [query.brands, update],
  );

  const clearAll = useCallback(() => setParams(new URLSearchParams()), [setParams]);

  const activeCount =
    (query.category !== 'all' ? 1 : 0) + (query.brands?.length ?? 0) + (query.minPrice != null || query.maxPrice != null ? 1 : 0) + (query.section ? 1 : 0) + (query.q ? 1 : 0);

  return { query, update, toggleBrand, clearAll, activeCount };
}
