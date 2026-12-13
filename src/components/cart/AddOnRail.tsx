import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/data/products';
import type { ResolvedCartLine } from '@/types';
import { formatPrice } from '@/utils/format';
import { AddToCart } from '../product/AddToCart';
import { ProductArt } from '../product/ProductArt';

/** "You might also like" add-ons: affordable, popular drinks not already in the cart. */
export function AddOnRail({ lines, onNavigate }: { lines: ResolvedCartLine[]; onNavigate?: () => void }) {
  const inCart = useMemo(() => new Set(lines.map((l) => l.productId)), [lines]);
  const cats = useMemo(() => new Set(lines.map((l) => l.product.category)), [lines]);
  // Recompute only when the *set* of products changes, not on every quantity tap.
  const signature = [...inCart].sort().join(',');
  const picks = useMemo(
    () =>
      PRODUCTS.filter((p) => !inCart.has(p.id) && p.variants[0].price <= 80)
        .sort((a, b) => Number(!cats.has(a.category)) - Number(!cats.has(b.category)) || b.popularity - a.popularity)
        .slice(0, 8),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [signature],
  );

  if (!picks.length) return null;
  return (
    <section className="rounded-2xl bg-white p-4" aria-label="Recommended add-ons">
      <h3 className="font-extrabold">You might also like</h3>
      <p className="mb-3 text-xs text-muted">Quick add-ons that pair well with your order</p>
      <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1">
        {picks.map((p) => (
          <div key={p.id} className="flex w-[128px] shrink-0 flex-col rounded-xl border border-line p-2">
            <Link to={`/product/${p.slug}`} onClick={onNavigate} className="block">
              <div className="aspect-square rounded-lg bg-surface">
                <ProductArt product={p} shadow={false} className="h-full w-full p-1" />
              </div>
              <p className="mt-1.5 line-clamp-2 min-h-[2rem] text-[11px] font-semibold leading-4">{p.name}</p>
              <p className="text-[10px] text-muted">{p.variants[0].size}</p>
            </Link>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-xs font-extrabold">{formatPrice(p.variants[0].price)}</span>
              <AddToCart product={p} variant={p.variants[0]} size="xs" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
