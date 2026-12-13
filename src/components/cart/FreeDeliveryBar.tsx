import { motion } from 'framer-motion';
import { Bike, PartyPopper } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD } from '@/utils/pricing';
import { formatPrice } from '@/utils/format';

export function FreeDeliveryBar({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const done = remaining === 0;
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex items-center gap-3">
        <span className={`grid h-9 w-9 place-items-center rounded-full ${done ? 'bg-fresh-50 text-fresh' : 'bg-brand-100 text-ink'}`}>
          {done ? <PartyPopper className="h-5 w-5" /> : <Bike className="h-5 w-5" />}
        </span>
        <p className="text-sm font-bold">
          {done ? (
            <>Yay! You’ve unlocked <span className="text-fresh">FREE delivery</span></>
          ) : (
            <>Add {formatPrice(remaining)} more for <span className="text-fresh">FREE delivery</span></>
          )}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-fresh" initial={false} animate={{ width: `${pct}%` }} transition={{ type: 'spring', damping: 20 }} />
      </div>
    </div>
  );
}
