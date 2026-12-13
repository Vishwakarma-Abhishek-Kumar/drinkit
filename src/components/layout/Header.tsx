import { ArrowLeft, ChevronDown, CircleUserRound, MapPin } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import { Logo } from '../common/Logo';
import { SearchBar } from '../search/SearchBar';
import { CartButton } from './CartButton';

const COMPACT_TITLES: [RegExp, string][] = [
  [/^\/product\//, ''],
  [/^\/products/, 'Shop drinks'],
  [/^\/cart/, 'My Cart'],
  [/^\/checkout/, 'Checkout'],
  [/^\/order\//, 'Order Status'],
  [/^\/account/, 'My Account'],
  [/^\/wishlist/, 'Favourites'],
];

function DeliveryInfo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const location = useUserStore((s) => s.location);
  const open = useUIStore((s) => s.openLocation);
  return (
    <button type="button" onClick={open} className="min-w-0 text-left" aria-label={`Change delivery location, currently ${location.area}`}>
      <p className={`text-[17px] font-extrabold leading-tight md:text-lg ${tone === 'dark' ? 'text-ink' : ''}`}>
        Delivery in {location.eta} minutes
      </p>
      <p className="flex items-center gap-1 truncate text-[13px] text-ink-soft">
        <MapPin className="h-3.5 w-3.5 shrink-0 md:hidden" />
        <span className="truncate">
          {location.area}, {location.city}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0" />
      </p>
    </button>
  );
}

function AccountButton() {
  const user = useUserStore((s) => s.user);
  const openLogin = useUIStore((s) => s.openLogin);
  if (user) {
    return (
      <Link to="/account" className="flex h-12 items-center gap-2 rounded-xl px-3 font-semibold transition hover:bg-surface">
        <CircleUserRound className="h-6 w-6" />
        <span className="max-w-[90px] truncate">{user.name.split(' ')[0] || 'Account'}</span>
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => openLogin()} className="h-12 rounded-xl px-4 text-lg font-semibold transition hover:bg-surface">
      Login
    </button>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useUserStore((s) => s.user);
  const openLogin = useUIStore((s) => s.openLogin);
  const compact = COMPACT_TITLES.find(([re]) => re.test(pathname));

  return (
    <>
      {/* Desktop / tablet header */}
      <header className="sticky top-0 z-40 hidden border-b border-line bg-white md:block">
        <div className="mx-auto flex h-[84px] max-w-[1400px] items-center gap-3 px-4 lg:gap-5 lg:px-8">
          <span className="lg:hidden"><Logo compact /></span>
          <span className="hidden lg:block"><Logo /></span>
          <div className="h-full w-px bg-line" />
          <div className="w-[180px] shrink-0 lg:w-[230px]">
            <DeliveryInfo />
          </div>
          <SearchBar className="min-w-[180px] flex-1" />
          <AccountButton />
          <CartButton />
        </div>
      </header>

      {/* Mobile header */}
      {compact ? (
        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-line bg-white px-2 md:hidden">
          <button type="button" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))} aria-label="Go back" className="grid h-10 w-10 place-items-center rounded-full hover:bg-surface">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="flex-1 truncate text-base font-extrabold">{compact[1]}</h1>
          <Link to="/search" aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-surface">
            <SearchIcon />
          </Link>
        </header>
      ) : (
        <header className="sticky top-0 z-40 bg-gradient-to-b from-brand to-brand-200 px-4 pb-3 pt-3 md:hidden">
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-ink/70">Drinkit in</p>
              <DeliveryInfo />
            </div>
            {user ? (
              <Link to="/account" aria-label="My account" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-sm">
                <CircleUserRound className="h-6 w-6" />
              </Link>
            ) : (
              <button type="button" onClick={() => openLogin()} aria-label="Login" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white shadow-sm">
                <CircleUserRound className="h-6 w-6" />
              </button>
            )}
          </div>
          <SearchBar className="h-11 border-transparent bg-white shadow-sm" />
        </header>
      )}
    </>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
