import { AnimatePresence } from 'framer-motion';
import { ChevronRight, ShieldCheck, Timer } from 'lucide-react';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { resolveLines, useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import { computeBill } from '@/utils/pricing';
import { formatPrice } from '@/utils/format';
import { EmptyGlass, EmptyState } from '../common/States';
import { AddOnRail } from './AddOnRail';
import { BillDetails } from './BillDetails';
import { CartLineRow } from './CartLineRow';
import { CouponBox } from './CouponBox';
import { FreeDeliveryBar } from './FreeDeliveryBar';

/** Cart body shared by the desktop drawer and the mobile /cart page. */
export function CartContents({ onNavigate, footerClassName = "" }: { onNavigate?: () => void; footerClassName?: string }) {
  const lines = useCartStore((s) => s.lines);
  const order = useCartStore((s) => s.order);
  const coupon = useCartStore((s) => s.coupon);
  const eta = useUserStore((s) => s.location.eta);
  const user = useUserStore((s) => s.user);
  const openLogin = useUIStore((s) => s.openLogin);
  const navigate = useNavigate();

  const resolved = useMemo(() => resolveLines(lines, order), [lines, order]);
  const bill = useMemo(() => computeBill(resolved, coupon), [resolved, coupon]);

  if (resolved.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center bg-white">
        <EmptyState
          icon={<EmptyGlass />}
          title="Your cart is thirsty!"
          message="Nothing in here yet. Add your favourite drinks and we’ll have them at your door in minutes."
          actionLabel="Start Shopping"
          actionTo="/"
          onAction={onNavigate}
        />
      </div>
    );
  }

  const proceed = () => {
    onNavigate?.();
    if (!user) openLogin('/checkout');
    else navigate('/checkout');
  };

  return (
    <>
      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        <section className="rounded-2xl bg-white p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100">
              <Timer className="h-5 w-5" />
            </span>
            <div>
              <p className="font-extrabold">Delivery in {eta} minutes</p>
              <p className="text-xs text-muted">
                Shipment of {bill.itemCount} {bill.itemCount === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <ul className="mt-1 divide-y divide-line">
            <AnimatePresence initial={false}>
              {resolved.map((l) => (
                <CartLineRow key={l.key} line={l} onNavigate={onNavigate} />
              ))}
            </AnimatePresence>
          </ul>
        </section>
        <FreeDeliveryBar subtotal={bill.subtotal} />
        <AddOnRail lines={resolved} onNavigate={onNavigate} />
        <CouponBox subtotal={bill.subtotal} />
        <BillDetails bill={bill} />
        <section className="rounded-2xl bg-white p-4">
          <h3 className="flex items-center gap-2 text-sm font-extrabold">
            <ShieldCheck className="h-4 w-4 text-fresh" /> Cancellation policy
          </h3>
          <p className="mt-1 text-xs text-muted">
            Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.
          </p>
        </section>
      </div>
      <div className={`pb-safe border-t border-line bg-white p-3 ${footerClassName}`}>
        <button
          type="button"
          onClick={proceed}
          className="flex h-14 w-full items-center justify-between rounded-2xl bg-fresh px-4 text-white shadow-sm transition hover:bg-fresh-dark"
        >
          <span className="text-left leading-tight">
            <span className="block text-base font-extrabold">{formatPrice(bill.grandTotal)}</span>
            <span className="block text-[11px] uppercase tracking-wide text-white/80">Total</span>
          </span>
          <span className="flex items-center gap-1 text-base font-extrabold">
            {user ? 'Proceed to Checkout' : 'Login to Proceed'} <ChevronRight className="h-5 w-5" />
          </span>
        </button>
      </div>
    </>
  );
}
