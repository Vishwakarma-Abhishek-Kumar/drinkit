import { Heart } from 'lucide-react';
import { useMemo } from 'react';
import { EmptyState } from '@/components/common/States';
import { ProductGrid } from '@/components/product/ProductGrid';
import { PRODUCT_BY_ID } from '@/data/products';
import { useUserStore } from '@/store/userStore';
import type { Product } from '@/types';

export default function WishlistPage() {
  const ids = useUserStore((s) => s.wishlist);
  const items = useMemo(() => ids.map((id) => PRODUCT_BY_ID.get(id)).filter((p): p is Product => !!p), [ids]);
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-5 md:px-5 lg:px-8">
      <h1 className="text-xl font-extrabold md:text-3xl">Your favourites</h1>
      <p className="mb-5 mt-1 text-sm text-muted">{items.length} saved {items.length === 1 ? 'drink' : 'drinks'}</p>
      {items.length ? (
        <ProductGrid products={items} columns="wide" />
      ) : (
        <EmptyState
          icon={<span className="grid h-24 w-24 place-items-center rounded-full bg-berry/10"><Heart className="h-12 w-12 text-berry" /></span>}
          title="No favourites yet"
          message="Tap the heart on any drink to save it here for quick reordering."
          actionLabel="Discover drinks"
          actionTo="/products"
        />
      )}
    </div>
  );
}
