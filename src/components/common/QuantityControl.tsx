import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/utils/format';

interface Props {
  qty: number;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  max?: number;
  className?: string;
}

const sizes = {
  xs: 'h-7 w-[56px] text-xs',
  sm: 'h-8 w-[66px] text-[13px]',
  md: 'h-9 w-[84px] text-sm',
  lg: 'h-11 w-[120px] text-base',
};

export function QuantityControl({ qty, onIncrement, onDecrement, size = 'sm', max = 12, className }: Props) {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-md bg-fresh font-bold text-white',
        sizes[size],
        className,
      )}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDecrement();
        }}
        aria-label="Decrease quantity"
        className="grid h-full flex-1 place-items-center rounded-l-md transition hover:bg-fresh-dark"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={3} />
      </button>
      <span className="relative w-6 overflow-hidden text-center tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={qty}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="block"
          >
            {qty}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onIncrement();
        }}
        disabled={qty >= max}
        aria-label="Increase quantity"
        className="grid h-full flex-1 place-items-center rounded-r-md transition hover:bg-fresh-dark disabled:opacity-50"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={3} />
      </button>
    </div>
  );
}
