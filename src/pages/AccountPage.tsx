import { ChevronRight, Heart, LogOut, MapPin, Package, Phone, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyGlass, EmptyState } from '@/components/common/States';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import { formatDateTime, formatPrice } from '@/utils/format';

export default function AccountPage() {
  const user = useUserStore((s) => s.user);
  const orders = useUserStore((s) => s.orders);
  const wishlist = useUserStore((s) => s.wishlist);
  const address = useUserStore((s) => s.savedAddress);
  const location = useUserStore((s) => s.location);
  const logout = useUserStore((s) => s.logout);
  const openLogin = useUIStore((s) => s.openLogin);
  const openLocation = useUIStore((s) => s.openLocation);
  const navigate = useNavigate();

  if (!user) {
    return (
      <EmptyState
        icon={<EmptyGlass />}
        title="You’re not logged in"
        message="Log in to see your orders, saved addresses and favourites."
        actionLabel="Login / Sign up"
        onAction={() => openLogin('/account')}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-12 pt-5 md:px-8">
      <section className="flex items-center gap-4 rounded-3xl bg-gradient-to-br from-brand to-brand-200 p-5">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-2xl font-extrabold text-brand">{user.name.charAt(0).toUpperCase() || <UserRound />}</span>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-extrabold">{user.name}</h1>
          <p className="flex items-center gap-1 text-sm text-ink-soft"><Phone className="h-3.5 w-3.5" /> +91 {user.phone}</p>
          {user.email && <p className="truncate text-sm text-ink-soft">{user.email}</p>}
        </div>
      </section>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link to="/wishlist" className="flex items-center gap-3 rounded-2xl border border-line p-4 hover:bg-surface">
          <Heart className="h-5 w-5 text-berry" />
          <span><span className="block font-bold">Favourites</span><span className="text-xs text-muted">{wishlist.length} saved</span></span>
        </Link>
        <button type="button" onClick={openLocation} className="flex items-center gap-3 rounded-2xl border border-line p-4 text-left hover:bg-surface">
          <MapPin className="h-5 w-5 text-sky" />
          <span className="min-w-0"><span className="block font-bold">Location</span><span className="block truncate text-xs text-muted">{location.area}</span></span>
        </button>
      </div>

      {address && (
        <section className="mt-4 rounded-3xl border border-line p-5">
          <h2 className="font-extrabold">Saved address · {address.label}</h2>
          <p className="mt-1 text-sm text-ink-soft">
            {address.house}, {address.area}, {address.city} – {address.pincode}
          </p>
        </section>
      )}

      <section className="mt-4 rounded-3xl border border-line p-5">
        <h2 className="flex items-center gap-2 font-extrabold"><Package className="h-5 w-5" /> Your orders</h2>
        {orders.length === 0 ? (
          <p className="mt-2 text-sm text-muted">
            No orders yet. <Link to="/" className="font-bold text-fresh">Start shopping →</Link>
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {orders.map((o) => (
              <li key={o.id}>
                <Link to={`/order/${o.id}`} className="flex items-center gap-3 py-3 hover:opacity-80">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">#{o.id}</span>
                    <span className="block truncate text-xs text-muted">
                      {formatDateTime(o.createdAt)} · {o.lines.map((l) => l.name).join(', ')}
                    </span>
                  </span>
                  <span className="text-sm font-extrabold">{formatPrice(o.bill.grandTotal)}</span>
                  <ChevronRight className="h-4 w-4 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <button
        type="button"
        onClick={() => {
          logout();
          toast('Logged out. See you soon!');
          navigate('/');
        }}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-berry font-bold text-berry transition hover:bg-berry hover:text-white"
      >
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </div>
  );
}
