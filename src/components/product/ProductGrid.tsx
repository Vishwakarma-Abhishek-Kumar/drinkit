import { motion } from 'framer-motion';
import type { Product } from '@/types';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, columns = 'default' }: { products: Product[]; columns?: 'default' | 'wide' | 'listing' }) {
  const cols =
    columns === 'listing'
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
      : columns === 'wide'
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
      : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';
  return (
    <div className={`grid gap-2 sm:gap-3 ${cols}`}>
      {products.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: Math.min(i, 12) * 0.025 }}
        >
          <ProductCard product={p} />
        </motion.div>
      ))}
    </div>
  );
}
