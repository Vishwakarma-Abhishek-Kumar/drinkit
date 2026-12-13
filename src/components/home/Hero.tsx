import { motion } from 'framer-motion';
import { ArrowRight, Timer, Zap } from 'lucide-react';
import { PRODUCT_BY_ID } from '@/data/products';
import { useUserStore } from '@/store/userStore';
import { ProductArt } from '../product/ProductArt';

const FLOATERS = [
  { id: 'p001', className: 'left-[-4%] top-[14%] w-[44%]', rotate: -12, delay: 0 },
  { id: 'p020', className: 'left-[20%] top-[-10%] w-[42%]', rotate: 6, delay: 0.4 },
  { id: 'p033', className: 'left-[38%] top-[20%] w-[44%]', rotate: -4, delay: 0.8 },
  { id: 'p005', className: 'right-[-6%] top-[-8%] w-[42%]', rotate: 12, delay: 1.2 },
  { id: 'p070', className: 'right-[6%] bottom-[-14%] w-[36%]', rotate: -8, delay: 0.6 },
];

const BUBBLES = Array.from({ length: 10 }, (_, i) => ({ left: `${(i * 37) % 100}%`, size: 8 + ((i * 7) % 18), delay: i * 0.6, duration: 6 + (i % 4) }));

export function Hero({ onExplore }: { onExplore: () => void }) {
  const eta = useUserStore((s) => s.location.eta);
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-400 to-[#FFB800]" aria-label="Drinkit promotion">
      {/* rising bubbles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <motion.span
            key={i}
            className="absolute bottom-[-30px] rounded-full border-2 border-white/60 bg-white/20"
            style={{ left: b.left, width: b.size, height: b.size }}
            animate={{ y: [0, -420], opacity: [0, 0.9, 0] }}
            transition={{ duration: b.duration, repeat: Infinity, delay: b.delay, ease: 'easeOut' }}
          />
        ))}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/25 blur-2xl" />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-aqua/25 blur-3xl" />
      </div>

      <div className="relative grid items-center gap-4 p-5 sm:p-8 md:grid-cols-[1.05fr_1fr] md:gap-8 md:p-10 lg:p-12">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-bold text-brand"
          >
            <Zap className="h-3.5 w-3.5 fill-brand" /> Drinks delivered in {eta} minutes
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 text-[28px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Your Favourite Drinks, Just Minutes Away!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 max-w-md text-sm font-medium text-ink/75 sm:mt-3 sm:text-base"
          >
            From morning coffee to midnight cravings. We’ve got your sip covered.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExplore}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-ink px-5 font-extrabold text-white shadow-pop sm:h-12 sm:px-6"
            >
              Explore Drinks <ArrowRight className="h-5 w-5" />
            </motion.button>
            <span className="hidden items-center gap-1.5 text-sm font-bold text-ink/80 sm:inline-flex">
              <Timer className="h-4 w-4" /> 60+ drinks · 12 categories
            </span>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-4 h-[170px] w-full max-w-[340px] sm:mt-0 sm:h-[260px] sm:max-w-none md:h-[300px]" aria-hidden="true">
          {FLOATERS.map((f) => {
            const p = PRODUCT_BY_ID.get(f.id);
            if (!p) return null;
            return (
              <motion.div
                key={f.id}
                className={`absolute ${f.className}`}
                initial={{ opacity: 0, y: 40, rotate: f.rotate }}
                animate={{ opacity: 1, y: [0, -12, 0], rotate: [f.rotate, f.rotate + 3, f.rotate] }}
                transition={{
                  opacity: { duration: 0.4, delay: f.delay * 0.3 },
                  y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
                  rotate: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
                }}
              >
                <ProductArt product={p} className="h-auto w-full drop-shadow-[0_18px_20px_rgba(0,0,0,0.25)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
