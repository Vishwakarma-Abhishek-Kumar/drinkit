import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartCount, useCartSubtotal } from '@/store/cartStore';
import { formatPrice } from '@/utils/format';

const HIDDEN_ON = [/^\/cart/, /^\/checkout/, /^\/order\//, /^\/product\//];

/** Mobile-only floating "View cart" summary above the bottom nav. */
export function StickyCartBar() {
  const count = useCartCount();
  const total = useCartSubtotal();
  const { pathname } = useLocation();
  const visible = count > 0 && !HIDDEN_ON.some((re) => re.test(pathname));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="fixed inset-x-3 bottom-[76px] z-30 md:hidden"
        >
          <Link to="/cart" className="flex items-center gap-3 rounded-2xl bg-fresh px-4 py-2.5 text-white shadow-pop">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span className="flex-1 leading-tight">
              <span className="block text-sm font-extrabold">
                {count} {count === 1 ? 'item' : 'items'} · {formatPrice(total)}
              </span>
              <span className="block text-[11px] text-white/80">Extra savings applied at checkout</span>
            </span>
            <span className="flex items-center text-sm font-extrabold">
              View cart <ChevronRight className="h-4 w-4" />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
