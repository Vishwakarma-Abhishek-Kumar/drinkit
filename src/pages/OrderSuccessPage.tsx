import { motion } from 'framer-motion';
import { Bike, Check, ClipboardCopy, MapPin, Package, PartyPopper, Receipt } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyGlass, EmptyState } from '@/components/common/States';
import { ProductArt } from '@/components/product/ProductArt';
import { PRODUCT_BY_ID } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { cn, formatDateTime, formatPrice } from '@/utils/format';

const STEPS = [
  { title: 'Order confirmed', icon: Check },
  { title: 'Packing your drinks', icon: Package },
  { title: 'Out for delivery', icon: Bike },
  { title: 'Delivered', icon: PartyPopper },
];

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  x: (i % 2 ? 1 : -1) * (40 + ((i * 53) % 160)),
  y: -(80 + ((i * 37) % 140)),
  r: (i * 47) % 360,
  c: ['#FFD233', '#0C9B5C', '#16C2D5', '#FF4D6D', '#2F80ED'][i % 5],
}));

export default function OrderSuccessPage() {
  const { id } = useParams();
  const order = useUserStore((s) => s.orders.find((o) => o.id === id));
  const add = useCartStore((s) => s.add);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const progress = useMemo(() => {
    if (!order) return { step: 0, minsLeft: 0 };
    const elapsed = (now - new Date(order.createdAt).getTime()) / 1000;
    const total = order.etaMinutes * 60;
    // Demo timeline compressed: steps advance every ~20s so the tracker visibly moves.
    const step = elapsed > total ? 3 : Math.min(2, Math.floor(elapsed / 20));
    return { step, minsLeft: Math.max(0, Math.ceil((total - elapsed) / 60)) };
  }, [order, now]);

  if (!order) {
    return <EmptyState icon={<EmptyGlass tone="#FF4D6D" />} title="Order not found" message="We couldn’t find this order on this device." actionLabel="Continue Shopping" actionTo="/" />;
  }

  const fresh = now - new Date(order.createdAt).getTime() < 8000;
  const reorder = () => {
    order.lines.forEach((l) => PRODUCT_BY_ID.get(l.productId) && add(l.productId, l.variantId, l.qty));
    toast.success('Items added to your cart');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-12 pt-6 md:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fresh to-[#0a7a49] p-6 text-center text-white md:p-10">
        {fresh &&
          CONFETTI.map((c, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-24 h-2.5 w-1.5 rounded-sm"
              style={{ background: c.c }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: c.x, y: [0, c.y, c.y + 260], opacity: [1, 1, 0], rotate: c.r * 3 }}
              transition={{ duration: 1.8, ease: 'easeOut', delay: 0.25 }}
            />
          ))}
        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-fresh shadow-pop"
        >
          <Check className="h-11 w-11" strokeWidth={3.5} />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-4 text-2xl font-extrabold md:text-3xl">
          {progress.step === 3 ? 'Delivered! Enjoy your drinks 🥤' : 'Order placed successfully!'}
        </motion.h1>
        <p className="mt-1 text-white/85">
          {progress.step === 3 ? 'Cheers! Hope every sip hits the spot.' : (
            <>Arriving in <span className="font-extrabold text-brand">{progress.minsLeft} {progress.minsLeft === 1 ? 'minute' : 'minutes'}</span></>
          )}
        </p>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(order.id).then(() => toast.success('Order ID copied'))}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold"
        >
          Order ID: {order.id} <ClipboardCopy className="h-4 w-4" />
        </button>
        <p className="mt-2 text-xs text-white/70">Placed {formatDateTime(order.createdAt)}</p>
      </section>

      <section className="mt-4 rounded-3xl border border-line p-5" aria-label="Order tracking">
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => {
            const done = i <= progress.step;
            const Icon = s.icon;
            return (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                {i > 0 && (
                  <span className="absolute right-1/2 top-5 h-1 w-full -translate-y-1/2 rounded bg-line">
                    <motion.span className="block h-full rounded bg-fresh" initial={false} animate={{ width: done ? '100%' : '0%' }} transition={{ duration: 0.6 }} />
                  </span>
                )}
                <motion.span
                  animate={i === progress.step && i < 3 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className={cn('relative z-10 grid h-10 w-10 place-items-center rounded-full border-2', done ? 'border-fresh bg-fresh text-white' : 'border-line bg-white text-muted')}
                >
                  <Icon className="h-5 w-5" />
                </motion.span>
                <span className={cn('mt-2 text-[11px] font-bold leading-tight md:text-xs', done ? 'text-ink' : 'text-muted')}>{s.title}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-3xl border border-line p-5">
          <h2 className="flex items-center gap-2 font-extrabold">
            <MapPin className="h-4 w-4" /> Delivering to {order.address.label}
          </h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            {order.address.house}, {order.address.area}
            {order.address.landmark && `, near ${order.address.landmark}`}, {order.address.city} – {order.address.pincode}
          </p>
          <p className="mt-2 text-sm text-muted">
            {order.customer.name} · +91 {order.customer.phone}
          </p>
          {order.instructions && <p className="mt-2 rounded-xl bg-surface px-3 py-2 text-xs text-ink-soft">“{order.instructions}”</p>}
        </section>
        <section className="rounded-3xl border border-line p-5">
          <h2 className="flex items-center gap-2 font-extrabold">
            <Receipt className="h-4 w-4" /> Payment
          </h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            {order.payment === 'cod' ? 'Cash on Delivery' : order.payment === 'upi' ? 'UPI (simulated)' : 'Card (simulated)'}
          </p>
          <div className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-muted">Items total</span><span>{formatPrice(order.bill.subtotal)}</span></div>
            {order.bill.couponDiscount > 0 && <div className="flex justify-between text-fresh"><span>Coupon {order.coupon}</span><span>−{formatPrice(order.bill.couponDiscount)}</span></div>}
            <div className="flex justify-between"><span className="text-muted">Delivery</span><span>{order.bill.deliveryFee ? formatPrice(order.bill.deliveryFee) : 'FREE'}</span></div>
            <div className="flex justify-between"><span className="text-muted">Handling</span><span>{formatPrice(order.bill.handlingFee)}</span></div>
            <div className="flex justify-between border-t border-dashed border-line pt-2 text-base font-extrabold"><span>{order.payment === 'cod' ? 'To pay' : 'Paid'}</span><span>{formatPrice(order.bill.grandTotal)}</span></div>
          </div>
        </section>
      </div>

      <section className="mt-4 rounded-3xl border border-line p-5">
        <h2 className="font-extrabold">Order summary · {order.bill.itemCount} items</h2>
        <ul className="mt-3 divide-y divide-line">
          {order.lines.map((l) => {
            const p = PRODUCT_BY_ID.get(l.productId);
            return (
              <li key={l.variantId} className="flex items-center gap-3 py-2.5">
                <span className="h-12 w-12 shrink-0 rounded-xl bg-surface">{p && <ProductArt product={p} shadow={false} className="h-full w-full" />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{l.name}</span>
                  <span className="text-xs text-muted">{l.size} × {l.qty}</span>
                </span>
                <span className="text-sm font-bold">{formatPrice(l.price * l.qty)}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="flex h-12 flex-1 items-center justify-center rounded-xl bg-fresh font-extrabold text-white transition hover:bg-fresh-dark">
          Continue Shopping
        </Link>
        <button type="button" onClick={reorder} className="h-12 flex-1 rounded-xl border border-ink font-extrabold transition hover:bg-ink hover:text-white">
          Order again
        </button>
      </div>
    </div>
  );
}
