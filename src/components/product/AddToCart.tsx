import { AnimatePresence, motion } from 'framer-motion';
import { useCartActions } from '@/hooks/useCartActions';
import { useLineQty } from '@/store/cartStore';
import type { Product, ProductVariant } from '@/types';
import { cn } from '@/utils/format';
import { QuantityControl } from '../common/QuantityControl';

interface Props {
  product: Product;
  variant: ProductVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

/** The green-outline ADD button that morphs into a +/- stepper. */
export function AddToCart({ product, variant, size = 'sm', className }: Props) {
  const qty = useLineQty(product.id, variant.id);
  const { increment, decrement } = useCartActions(product, variant);
  const h = { xs: 'h-7 w-[56px] text-xs', sm: 'h-8 w-[66px] text-[13px]', md: 'h-9 w-[84px] text-sm', lg: 'h-11 w-[120px] text-base' }[size];

  return (
    <div className={cn('relative', className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add"
            type="button"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.14 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              increment();
            }}
            aria-label={`Add ${product.name} ${variant.size} to cart`}
            className={cn(
              'rounded-md border border-fresh bg-fresh-50 font-semibold uppercase text-fresh transition hover:bg-fresh hover:text-white',
              h,
            )}
          >
            Add
          </motion.button>
        ) : (
          <motion.div
            key="qty"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <QuantityControl qty={qty} onIncrement={increment} onDecrement={decrement} size={size} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
