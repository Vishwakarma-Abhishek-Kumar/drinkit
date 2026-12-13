import { motion, useAnimationControls } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useCartCount, useCartSubtotal } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { formatPrice } from '@/utils/format';

export function CartButton() {
  const count = useCartCount();
  const total = useCartSubtotal();
  const openCart = useUIStore((s) => s.openCart);
  const controls = useAnimationControls();
  const prev = useRef(count);

  useEffect(() => {
    if (count > prev.current) void controls.start({ scale: [1, 1.12, 0.96, 1], rotate: [0, -6, 4, 0], transition: { duration: 0.45 } });
    prev.current = count;
  }, [count, controls]);

  return (
    <motion.button
      type="button"
      animate={controls}
      whileTap={{ scale: 0.96 }}
      onClick={openCart}
      aria-label={count ? `Open cart, ${count} items, ${formatPrice(total)}` : 'Open cart'}
      className="flex h-12 min-w-[124px] items-center gap-2.5 rounded-xl bg-fresh px-4 text-white shadow-sm transition hover:bg-fresh-dark"
    >
      <ShoppingCart className="h-6 w-6" />
      {count > 0 ? (
        <span className="text-left leading-tight">
          <span className="block text-xs font-bold">{count} {count === 1 ? 'item' : 'items'}</span>
          <span className="block text-sm font-extrabold">{formatPrice(total)}</span>
        </span>
      ) : (
        <span className="text-sm font-extrabold">My Cart</span>
      )}
    </motion.button>
  );
}
