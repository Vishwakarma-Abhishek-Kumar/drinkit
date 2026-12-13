import { motion } from 'framer-motion';
import { cn } from '@/utils/format';

export function Shimmer({ className }: { className?: string }) {
  return <div className={cn('shimmer rounded-lg', className)} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-2.5">
      <Shimmer className="aspect-square w-full rounded-xl" />
      <Shimmer className="h-3 w-12" />
      <Shimmer className="h-3.5 w-full" />
      <Shimmer className="h-3.5 w-3/4" />
      <Shimmer className="h-3 w-14" />
      <div className="mt-1 flex items-center justify-between">
        <Shimmer className="h-5 w-12" />
        <Shimmer className="h-8 w-16" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5"
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </motion.div>
  );
}

export function RailSkeleton() {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="w-[150px] shrink-0 sm:w-[176px]">
          <ProductCardSkeleton />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Shimmer className="aspect-square w-full rounded-3xl" />
      <div className="space-y-4">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="h-8 w-3/4" />
        <Shimmer className="h-4 w-40" />
        <div className="flex gap-3">
          <Shimmer className="h-20 w-28" />
          <Shimmer className="h-20 w-28" />
        </div>
        <Shimmer className="h-12 w-full" />
        <Shimmer className="h-28 w-full" />
      </div>
    </div>
  );
}
