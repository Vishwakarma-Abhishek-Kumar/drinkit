import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ProductImage } from '@/components/product/ProductImage';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';

const counts = PRODUCTS.reduce<Record<string, number>>((acc, p) => ((acc[p.category] = (acc[p.category] ?? 0) + 1), acc), {});

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-5 md:px-5 lg:px-8">
      <h1 className="text-xl font-extrabold md:text-3xl">All categories</h1>
      <p className="mt-1 text-sm text-muted">Pick a mood, we’ll bring the drink.</p>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:gap-5 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <Link to={c.id === 'all' ? '/products' : `/products?category=${c.id}`} className="group block">
              <span className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl" style={{ background: c.bg }}>
                <ProductImage visual={c.visual} alt="" className="h-[78%] w-[78%] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105" />
              </span>
              <span className="mt-2 block text-center text-sm font-extrabold leading-tight">{c.name}</span>
              <span className="block text-center text-xs text-muted">{c.id === 'all' ? PRODUCTS.length : counts[c.id] ?? 0} items</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
