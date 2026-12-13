import { motion } from 'framer-motion';
import { CATEGORIES } from '@/data/categories';
import type { CategoryId } from '@/types';
import { cn } from '@/utils/format';
import { ProductImage } from '../product/ProductImage';

interface Props {
  active?: CategoryId;
  onSelect: (id: CategoryId) => void;
}

export function CategoryStrip({ active, onSelect }: Props) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:px-0 xl:grid-cols-12" role="tablist" aria-label="Drink categories">
      {CATEGORIES.map((c) => {
        const isActive = c.id === active;
        return (
          <motion.button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(c.id)}
            className="group flex w-[78px] shrink-0 flex-col items-center gap-1.5 md:w-auto"
          >
            <span
              className={cn(
                'relative grid aspect-square w-full place-items-center overflow-hidden rounded-2xl border-2 transition',
                isActive ? 'border-ink shadow-card' : 'border-transparent',
              )}
              style={{ background: c.bg }}
            >
              <ProductImage visual={c.visual} alt="" shadow={false} className="h-[88%] w-[88%] transition-transform duration-300 group-hover:scale-110" />
              {isActive && <motion.span layoutId="cat-active" className="absolute inset-x-3 bottom-1 h-1 rounded-full bg-ink" />}
            </span>
            <span className={cn('line-clamp-2 text-center text-[11px] leading-tight md:text-xs', isActive ? 'font-extrabold' : 'font-semibold text-ink-soft')}>
              {c.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
