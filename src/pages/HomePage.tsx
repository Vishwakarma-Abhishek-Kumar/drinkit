import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { Hero } from '@/components/home/Hero';
import { PromoCards } from '@/components/home/PromoCards';
import { ErrorState } from '@/components/common/States';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductRail } from '@/components/product/ProductRail';
import { ProductGridSkeleton } from '@/components/product/Skeletons';
import { CATEGORY_MAP } from '@/data/categories';
import { PRODUCT_BY_ID } from '@/data/products';
import { SECTIONS } from '@/data/sections';
import { useAsync } from '@/hooks/useAsync';
import { api } from '@/services/api';
import { useUserStore } from '@/store/userStore';
import type { CategoryId, Product } from '@/types';

export default function HomePage() {
  const [category, setCategory] = useState<CategoryId>('all');
  const exploreRef = useRef<HTMLDivElement>(null);
  const all = useAsync(() => api.getProducts(), []);
  const filtered = useAsync(() => api.getProducts({ category }), [category]);
  const viewedIds = useUserStore((s) => s.recentlyViewed);

  const recentlyViewed = useMemo(() => viewedIds.map((id) => PRODUCT_BY_ID.get(id)).filter((p): p is Product => !!p), [viewedIds]);

  const rails = useMemo(() => {
    if (!all.data) return [];
    return SECTIONS.map((s) => {
      const items = all.data!.filter(s.filter);
      if (s.sort) items.sort(s.sort);
      return { section: s, items: items.slice(0, 14) };
    });
  }, [all.data]);

  const categoryName = CATEGORY_MAP[category].name;
  const shown = filtered.data?.slice(0, 12) ?? [];

  const explore = () => exploreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-4 md:px-5 lg:px-8">
      <Hero onExplore={explore} />

      <section ref={exploreRef} className="scroll-mt-28 pt-7" aria-label="Shop by category">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold tracking-tight md:text-[22px]">Shop by category</h2>
          <Link to="/categories" className="text-sm font-bold text-fresh hover:underline md:hidden">
            View all
          </Link>
        </div>
        <CategoryStrip active={category} onSelect={setCategory} />
      </section>

      <section className="pt-6" aria-live="polite" aria-label={`${categoryName} drinks`}>
        <div className="mb-3 flex items-end justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.div key={category} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={{ duration: 0.18 }}>
              <h2 className="text-lg font-bold tracking-tight md:text-[22px]">{category === 'all' ? 'Popular right now' : categoryName}</h2>
              {filtered.data && <p className="text-xs text-muted md:text-sm">{filtered.data.length} drinks available</p>}
            </motion.div>
          </AnimatePresence>
          <Link to={category === 'all' ? '/products' : `/products?category=${category}`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-fresh hover:underline md:text-base">
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {filtered.error ? (
          <ErrorState onRetry={filtered.retry} />
        ) : filtered.loading ? (
          <ProductGridSkeleton count={12} />
        ) : (
          <ProductGrid key={category} products={shown} columns="wide" />
        )}
      </section>

      <section className="pt-8" aria-label="Offers">
        <PromoCards />
      </section>

      {recentlyViewed.length > 0 && <ProductRail title="Recently viewed" subtitle="Pick up where you left off" products={recentlyViewed} />}

      {all.error ? (
        <ErrorState onRetry={all.retry} />
      ) : all.loading ? (
        <>
          <ProductRail title="Bestsellers" products={[]} loading />
          <ProductRail title="Trending Drinks" products={[]} loading />
        </>
      ) : (
        rails.map(({ section, items }) => (
          <ProductRail key={section.id} title={section.title} subtitle={section.subtitle} products={items} seeAllTo={`/products?section=${section.id}`} />
        ))
      )}
    </div>
  );
}
