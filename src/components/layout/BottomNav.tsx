import { motion } from 'framer-motion';
import { Home, LayoutGrid, Search, ShoppingBag } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useCartCount } from '@/store/cartStore';
import { cn } from '@/utils/format';

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/categories', label: 'Categories', icon: LayoutGrid, end: false },
  { to: '/search', label: 'Search', icon: Search, end: false },
  { to: '/cart', label: 'Cart', icon: ShoppingBag, end: false },
];

export function BottomNav() {
  const count = useCartCount();
  return (
    <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden" aria-label="Primary">
      <ul className="grid h-16 grid-cols-4">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn('relative flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold', isActive ? 'text-ink' : 'text-muted')
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="bottom-nav-pill" className="absolute top-0 h-1 w-10 rounded-b-full bg-brand-500" />}
                  <span className="relative">
                    <Icon className={cn('h-[22px] w-[22px]', isActive && 'stroke-[2.5]')} />
                    {label === 'Cart' && count > 0 && (
                      <motion.span
                        key={count}
                        initial={{ scale: 0.4 }}
                        animate={{ scale: 1 }}
                        className="absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-fresh px-1 text-[10px] font-extrabold text-white"
                      >
                        {count}
                      </motion.span>
                    )}
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
