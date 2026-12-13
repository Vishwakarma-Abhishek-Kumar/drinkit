import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCT_BY_ID } from '@/data/products';
import { ProductArt } from '../product/ProductArt';

const PROMOS = [
  { title: 'Energy Hour', copy: 'Cans that keep you going till 3 AM', cta: 'Power up', to: '/products?category=energy-drinks', bg: 'from-[#1E3F8F] to-[#0B1F4F]', text: 'text-white', products: ['p020', 'p022'] },
  { title: 'Summer Coolers', copy: 'Juices, chaas & fizz under ₹99', cta: 'Cool down', to: '/products?section=summer', bg: 'from-[#16C2D5] to-[#0C9B5C]', text: 'text-white', products: ['p036', 'p062'] },
  { title: 'Coffee Break', copy: 'Cold brews & instant jars, delivered hot-fast', cta: 'Get brewing', to: '/products?section=coffee', bg: 'from-[#F4E3D0] to-[#D8B48C]', text: 'text-ink', products: ['p072', 'p080'] },
];

export function PromoCards() {
  return (
    <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:px-0">
      {PROMOS.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="w-[82%] shrink-0 snap-start sm:w-[60%] md:w-auto"
        >
          <Link to={p.to} className={`group relative flex h-[168px] overflow-hidden rounded-3xl bg-gradient-to-br ${p.bg} p-5 ${p.text}`}>
            <div className="relative z-10 flex max-w-[58%] flex-col">
              <h3 className="text-xl font-extrabold leading-tight">{p.title}</h3>
              <p className="mt-1 text-sm opacity-85">{p.copy}</p>
              <span className={`mt-auto inline-flex w-fit items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-extrabold ${p.text === 'text-white' ? 'bg-white text-ink' : 'bg-ink text-white'}`}>
                {p.cta} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </div>
            <div className="absolute -right-2 bottom-0 flex h-full w-[52%] items-end">
              {p.products.map((id, j) => {
                const prod = PRODUCT_BY_ID.get(id);
                return prod ? (
                  <ProductArt
                    key={id}
                    product={prod}
                    className={`h-[86%] w-1/2 transition-transform duration-300 group-hover:-translate-y-1 ${j === 1 ? '-ml-4 rotate-6' : '-rotate-6'}`}
                  />
                ) : null;
              })}
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
