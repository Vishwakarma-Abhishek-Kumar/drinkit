import { useCallback } from 'react';
import { toast } from 'sonner';
import { ProductArt } from '@/components/product/ProductArt';
import { MAX_QTY, useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import type { Product, ProductVariant } from '@/types';

/** Toast shown the first time a variant lands in the cart. */
export function notifyAdded(product: Product, variant: ProductVariant, qty = 1) {
  toast.custom(
    (t) => (
      <div className="flex w-[340px] max-w-[92vw] items-center gap-3 rounded-2xl bg-ink p-3 pr-4 text-white shadow-pop">
        <div className="h-12 w-12 shrink-0 rounded-xl bg-white/10 p-1">
          <ProductArt product={product} shadow={false} className="h-full w-full" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-brand">Added to cart{qty > 1 ? ` · ${qty}` : ''}</p>
          <p className="truncate text-sm font-bold">{product.name}</p>
          <p className="text-xs text-white/60">{variant.size}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            useUIStore.getState().openCart();
            toast.dismiss(t);
          }}
          className="rounded-lg bg-brand px-3 py-1.5 text-xs font-extrabold text-ink"
        >
          View
        </button>
      </div>
    ),
    { duration: 2200, id: `add-${variant.id}` },
  );
}

export function useCartActions(product: Product, variant: ProductVariant) {
  const add = useCartStore((s) => s.add);
  const decrement = useCartStore((s) => s.decrement);

  const increment = useCallback(() => {
    const current = useCartStore.getState().lines[`${product.id}::${variant.id}`]?.qty ?? 0;
    if (current >= MAX_QTY) {
      toast.error(`You can add up to ${MAX_QTY} of this item`);
      return;
    }
    add(product.id, variant.id);
    if (current === 0) notifyAdded(product, variant);
  }, [add, product, variant]);

  const dec = useCallback(() => {
    const current = useCartStore.getState().lines[`${product.id}::${variant.id}`]?.qty ?? 0;
    decrement(product.id, variant.id);
    if (current === 1) toast(`${product.name} removed`, { duration: 1500, id: `rm-${variant.id}` });
  }, [decrement, product, variant]);

  return { increment, decrement: dec };
}
