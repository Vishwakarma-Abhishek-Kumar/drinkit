import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cartStore';
import type { ResolvedCartLine } from '@/types';
import { formatPrice } from '@/utils/format';
import { QuantityControl } from '../common/QuantityControl';
import { ProductArt } from '../product/ProductArt';

function CartLineRowBase({ line, onNavigate }: { line: ResolvedCartLine; onNavigate?: () => void }) {
  const { product, variant, qty } = line;
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const remove = useCartStore((s) => s.remove);
  const add = useCartStore((s) => s.add);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, height: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 py-3"
    >
      <Link to={`/product/${product.slug}`} onClick={onNavigate} className="h-16 w-16 shrink-0 rounded-xl border border-line bg-surface p-1">
         <ProductArt product={product} variant={variant} shadow={false} className="h-full w-full" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to={`/product/${product.slug}`} onClick={onNavigate} className="line-clamp-2 text-sm font-semibold leading-snug hover:underline">
          {product.name}
        </Link>
        <p className="text-xs text-muted">{variant.size}</p>
        <p className="mt-0.5 text-sm font-extrabold">
          {formatPrice(variant.price * qty)}
          {variant.mrp > variant.price && <span className="ml-1.5 text-xs font-normal text-muted line-through">{formatPrice(variant.mrp * qty)}</span>}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <QuantityControl qty={qty} onIncrement={() => increment(product.id, variant.id)} onDecrement={() => decrement(product.id, variant.id)} />
        <button
          type="button"
          onClick={() => {
            remove(product.id, variant.id);
            toast(`${product.name} removed`, {
              duration: 3000,
              action: { label: 'Undo', onClick: () => add(product.id, variant.id, qty) },
            });
          }}
          className="flex items-center gap-1 text-[11px] font-semibold text-muted hover:text-berry"
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 className="h-3 w-3" /> Remove
        </button>
      </div>
    </motion.li>
  );
}

export const CartLineRow = memo(CartLineRowBase);
