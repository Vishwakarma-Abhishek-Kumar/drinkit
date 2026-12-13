import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';
import { useIsWishlisted, useUserStore } from '@/store/userStore';
import type { Product } from '@/types';
import { cn } from '@/utils/format';

export function WishlistButton({ product, className, size = 'sm' }: { product: Product; className?: string; size?: 'sm' | 'lg' }) {
  const active = useIsWishlisted(product.id);
  const toggle = useUserStore((s) => s.toggleWishlist);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.8 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(product.id);
        toast(added ? 'Saved to favourites' : 'Removed from favourites', { duration: 1400, id: `wish-${product.id}` });
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}
      className={cn(
        'grid place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105',
        size === 'lg' ? 'h-11 w-11' : 'h-8 w-8',
        className,
      )}
    >
      <Heart className={cn(size === 'lg' ? 'h-5 w-5' : 'h-4 w-4', active ? 'fill-berry text-berry' : 'text-ink/60')} />
    </motion.button>
  );
}
