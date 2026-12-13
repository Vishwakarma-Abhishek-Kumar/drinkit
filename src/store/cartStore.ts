import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PRODUCT_BY_ID } from '@/data/products';
import type { CartLine, ResolvedCartLine } from '@/types';
import { cartKey } from '@/utils/format';

export const MAX_QTY = 12;

interface CartState {
  lines: Record<string, CartLine>;
  /** Ordered keys so the cart keeps insertion order. */
  order: string[];
  coupon: string | null;
  add: (productId: string, variantId: string, qty?: number) => void;
  setQty: (productId: string, variantId: string, qty: number) => void;
  increment: (productId: string, variantId: string) => void;
  decrement: (productId: string, variantId: string) => void;
  remove: (productId: string, variantId: string) => void;
  clear: () => void;
  applyCoupon: (code: string | null) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: {},
      order: [],
      coupon: null,
      add: (productId, variantId, qty = 1) => {
        const key = cartKey(productId, variantId);
        const existing = get().lines[key];
        get().setQty(productId, variantId, (existing?.qty ?? 0) + qty);
      },
      setQty: (productId, variantId, qty) =>
        set((s) => {
          const key = cartKey(productId, variantId);
          const next = Math.min(MAX_QTY, Math.max(0, qty));
          if (next === 0) {
            const { [key]: _removed, ...rest } = s.lines;
            void _removed;
            return { lines: rest, order: s.order.filter((k) => k !== key) };
          }
          const order = s.order.includes(key) ? s.order : [...s.order, key];
          return { lines: { ...s.lines, [key]: { key, productId, variantId, qty: next } }, order };
        }),
      increment: (productId, variantId) => get().add(productId, variantId, 1),
      decrement: (productId, variantId) => {
        const line = get().lines[cartKey(productId, variantId)];
        if (line) get().setQty(productId, variantId, line.qty - 1);
      },
      remove: (productId, variantId) => get().setQty(productId, variantId, 0),
      clear: () => set({ lines: {}, order: [], coupon: null }),
      applyCoupon: (code) => set({ coupon: code }),
    }),
    { name: 'drinkit-cart', version: 1 },
  ),
);

/** Join raw lines with catalogue data; drops anything that no longer exists. */
export function resolveLines(lines: Record<string, CartLine>, order: string[]): ResolvedCartLine[] {
  const out: ResolvedCartLine[] = [];
  for (const key of order) {
    const line = lines[key];
    if (!line) continue;
    const product = PRODUCT_BY_ID.get(line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (product && variant) out.push({ ...line, product, variant });
  }
  return out;
}

/** Quantity of one variant — tiny selector so cards only re-render when *their* line changes. */
export const useLineQty = (productId: string, variantId: string) =>
  useCartStore((s) => s.lines[cartKey(productId, variantId)]?.qty ?? 0);

/** Totals used in the header / sticky bar. Returns primitives to keep renders cheap. */
export const useCartCount = () => useCartStore((s) => Object.values(s.lines).reduce((n, l) => n + l.qty, 0));
export const useCartSubtotal = () =>
  useCartStore((s) =>
    Object.values(s.lines).reduce((sum, l) => {
      const v = PRODUCT_BY_ID.get(l.productId)?.variants.find((x) => x.id === l.variantId);
      return sum + (v ? v.price * l.qty : 0);
    }, 0),
  );
