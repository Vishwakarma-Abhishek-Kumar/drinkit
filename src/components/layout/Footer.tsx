import { Link } from 'react-router-dom';
import { CATEGORIES } from '@/data/categories';
import { Logo } from '../common/Logo';

export function Footer() {
  return (
    <footer className="mt-12 hidden border-t border-line bg-surface md:block">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-8 py-12 lg:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm font-semibold">Every Sip. Every Mood. Delivered Fast.</p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            India’s beverage-only quick commerce. Cold drinks, juices, coffee, energy and more — at your door in minutes.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider">Categories</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={`/products?category=${c.id}`} className="hover:text-ink">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider">Your Drinkit</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/account" className="hover:text-ink">My account & orders</Link></li>
            <li><Link to="/wishlist" className="hover:text-ink">Favourites</Link></li>
            <li><Link to="/cart" className="hover:text-ink">Cart</Link></li>
            <li><Link to="/products?sort=newest" className="hover:text-ink">New arrivals</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} Drinkit · Frontend prototype — orders and payments are simulated. Brand names belong to their respective owners.
      </div>
    </footer>
  );
}
