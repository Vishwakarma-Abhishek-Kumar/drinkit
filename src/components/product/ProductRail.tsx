import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { RailSkeleton } from './Skeletons';

interface Props {
  title: string;
  subtitle?: string;
  products: Product[];
  seeAllTo?: string;
  loading?: boolean;
}

export function ProductRail({ title, subtitle, products, seeAllTo, loading }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });

  if (!loading && products.length === 0) return null;

  return (
    <section className="py-4" aria-label={title}>
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight md:text-[22px]">{title}</h2>
          {subtitle && <p className="text-xs text-muted md:text-sm">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {seeAllTo && (
            <Link to={seeAllTo} className="text-sm font-bold text-fresh hover:underline md:text-base">
              See all
            </Link>
          )}
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`Scroll ${title} left`}
            className="hidden h-8 w-8 place-items-center rounded-full border border-line bg-white shadow-sm transition hover:bg-surface md:grid"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`Scroll ${title} right`}
            className="hidden h-8 w-8 place-items-center rounded-full border border-line bg-white shadow-sm transition hover:bg-surface md:grid"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      {loading ? (
        <RailSkeleton />
      ) : (
        <div ref={ref} className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
          {products.map((p) => (
            <div key={p.id} className="w-[150px] shrink-0 snap-start sm:w-[176px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
