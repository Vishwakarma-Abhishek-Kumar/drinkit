import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Briefcase, Building2, Check, CreditCard, Home, Loader2, Lock, MapPin, Smartphone, Timer } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { BillDetails } from '@/components/cart/BillDetails';
import { EmptyGlass, EmptyState } from '@/components/common/States';
import { ProductArt } from '@/components/product/ProductArt';
import { api } from '@/services/api';
import { resolveLines, useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import type { Address, Customer, Order, PaymentMethod } from '@/types';
import { cn, formatPrice, generateOrderId } from '@/utils/format';
import { computeBill } from '@/utils/pricing';

const INSTRUCTION_CHIPS = ['Leave at the door', 'Don’t ring the bell', 'Avoid calling', 'Pet at home', 'Hand over to security'];
const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM'];

type Errors = Partial<Record<'house' | 'area' | 'pincode' | 'name' | 'phone' | 'email', string>>;

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-berry">{error}</span>}
    </label>
  );
}

const inputCls = (err?: string) =>
  cn('mt-1.5 h-11 w-full rounded-xl border px-3 font-medium outline-none transition focus:border-ink/40', err ? 'border-berry' : 'border-line');

export default function CheckoutPage() {
  const navigate = useNavigate();
  const lines = useCartStore((s) => s.lines);
  const order = useCartStore((s) => s.order);
  const coupon = useCartStore((s) => s.coupon);
  const clearCart = useCartStore((s) => s.clear);
  const user = useUserStore((s) => s.user);
  const location = useUserStore((s) => s.location);
  const saved = useUserStore((s) => s.savedAddress);
  const saveAddress = useUserStore((s) => s.saveAddress);
  const addOrder = useUserStore((s) => s.addOrder);
  const updateUser = useUserStore((s) => s.updateUser);
  const openLogin = useUIStore((s) => s.openLogin);

  const resolved = useMemo(() => resolveLines(lines, order), [lines, order]);
  const bill = useMemo(() => computeBill(resolved, coupon), [resolved, coupon]);

  const [address, setAddress] = useState<Address>(
    () =>
      saved ?? { label: 'Home', house: '', area: location.area, landmark: '', city: location.city, pincode: location.pincode },
  );
  const [customer, setCustomer] = useState<Customer>(() => ({ name: user?.name ?? '', phone: user?.phone ?? '', email: user?.email ?? '' }));
  const [chips, setChips] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('upi');
  const [upiApp, setUpiApp] = useState(UPI_APPS[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [processing, setProcessing] = useState<null | 'paying' | 'placing'>(null);

  // Fill receiver details once the user logs in on this page (state was created while logged out).
  useEffect(() => {
    if (!user) return;
    setCustomer((c) => ({
      name: c.name || user.name || '',
      phone: c.phone || user.phone || '',
      email: c.email || user.email || '',
    }));
  }, [user]);

  if (!user) {
    return (
      <EmptyState
        icon={<EmptyGlass />}
        title="Log in to checkout"
        message="We need your phone number to send delivery updates."
        actionLabel="Login / Sign up"
        onAction={() => openLogin('/checkout')}
      />
    );
  }

  if (resolved.length === 0 && !processing) {
    return <EmptyState icon={<EmptyGlass />} title="Your cart is empty" message="Add a few drinks before checking out." actionLabel="Start Shopping" actionTo="/" />;
  }

  const validate = () => {
    const e: Errors = {};
    if (address.house.trim().length < 2) e.house = 'Enter your flat / house number';
    if (address.area.trim().length < 3) e.area = 'Enter your area or street';
    if (!/^\d{6}$/.test(address.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
    if (customer.name.trim().length < 2) e.name = 'Enter the receiver’s name';
    if (!/^[6-9]\d{9}$/.test(customer.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) e.email = 'Enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = async () => {
    if (!validate()) {
      toast.error('Please fix the highlighted details');
      document.querySelector('[data-checkout-form]')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const newOrder: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      etaMinutes: location.eta,
      lines: resolved.map((l) => ({
        productId: l.productId,
        variantId: l.variantId,
        name: l.product.name,
        brand: l.product.brand,
        size: l.variant.size,
        price: l.variant.price,
        mrp: l.variant.mrp,
        qty: l.qty,
      })),
      bill,
      address,
      customer,
      instructions: [...chips, note.trim()].filter(Boolean).join(' · '),
      payment,
      coupon: bill.couponDiscount ? coupon ?? undefined : undefined,
    };
    try {
      setProcessing(payment === 'cod' ? 'placing' : 'paying');
      if (payment !== 'cod') setTimeout(() => setProcessing('placing'), 900);
      const placed = await api.placeOrder(newOrder);
      saveAddress(address);
      updateUser({ name: customer.name, email: customer.email || user.email });
      addOrder(placed);
      navigate(`/order/${placed.id}`, { replace: true });
      clearCart();
    } catch {
      setProcessing(null);
      toast.error('Couldn’t place your order. Please try again.');
    }
  };

  const labelIcons = { Home, Work: Briefcase, Other: Building2 } as const;

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-40 pt-4 md:px-8 md:pb-12">
      <h1 className="mb-4 hidden text-3xl font-extrabold md:block">Checkout</h1>
      <div className="grid gap-5 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0 space-y-4" data-checkout-form>
          {/* Address */}
          <section className="rounded-3xl border border-line p-4 md:p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <MapPin className="h-5 w-5" /> Delivery address
            </h2>
            <div className="mt-3 flex gap-2">
              {(['Home', 'Work', 'Other'] as const).map((l) => {
                const Icon = labelIcons[l];
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setAddress((a) => ({ ...a, label: l }))}
                    className={cn('flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold transition', address.label === l ? 'border-ink bg-ink text-white' : 'border-line')}
                  >
                    <Icon className="h-4 w-4" /> {l}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Flat / House no. / Floor" error={errors.house}>
                <input value={address.house} onChange={(e) => setAddress({ ...address, house: e.target.value })} placeholder="e.g. 4B, Sunrise Apartments" className={inputCls(errors.house)} />
              </Field>
              <Field label="Area / Street" error={errors.area}>
                <input value={address.area} onChange={(e) => setAddress({ ...address, area: e.target.value })} className={inputCls(errors.area)} />
              </Field>
              <Field label="Landmark (optional)">
                <input value={address.landmark} onChange={(e) => setAddress({ ...address, landmark: e.target.value })} placeholder="Near…" className={inputCls()} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City">
                  <input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className={inputCls()} />
                </Field>
                <Field label="Pincode" error={errors.pincode}>
                  <input value={address.pincode} inputMode="numeric" onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} className={inputCls(errors.pincode)} />
                </Field>
              </div>
            </div>
          </section>

          {/* Customer */}
          <section className="rounded-3xl border border-line p-4 md:p-6">
            <h2 className="text-lg font-extrabold">Receiver details</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Field label="Name" error={errors.name}>
                <input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} className={inputCls(errors.name)} />
              </Field>
              <Field label="Mobile number" error={errors.phone}>
                <input value={customer.phone} inputMode="numeric" onChange={(e) => setCustomer({ ...customer, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} className={inputCls(errors.phone)} />
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input type="email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} className={inputCls(errors.email)} />
              </Field>
            </div>
          </section>

          {/* Instructions */}
          <section className="rounded-3xl border border-line p-4 md:p-6">
            <h2 className="text-lg font-extrabold">Delivery instructions</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {INSTRUCTION_CHIPS.map((c) => {
                const on = chips.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setChips((s) => (on ? s.filter((x) => x !== c) : [...s, c]))}
                    className={cn('flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition', on ? 'border-fresh bg-fresh-50 text-fresh' : 'border-line')}
                  >
                    {on && <Check className="h-3.5 w-3.5" />} {c}
                  </button>
                );
              })}
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 200))}
              rows={2}
              placeholder="Anything else for the delivery partner?"
              aria-label="Delivery note"
              className="mt-3 w-full resize-none rounded-xl border border-line p-3 text-sm outline-none focus:border-ink/40"
            />
          </section>

          {/* Payment */}
          <section className="rounded-3xl border border-line p-4 md:p-6">
            <h2 className="text-lg font-extrabold">Payment method</h2>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
              <Lock className="h-3 w-3" /> Prototype — payments are simulated and no money is charged.
            </p>
            <div className="mt-3 space-y-2.5" role="radiogroup" aria-label="Payment method">
              {(
                [
                  { id: 'upi', title: 'UPI', copy: 'Pay instantly with any UPI app', icon: Smartphone },
                  { id: 'card', title: 'Credit / Debit Card', copy: 'Visa, Mastercard, RuPay & more', icon: CreditCard },
                  { id: 'cod', title: 'Cash on Delivery', copy: 'Pay with cash or scan QR at your door', icon: Banknote },
                ] as const
              ).map(({ id, title, copy, icon: Icon }) => {
                const on = payment === id;
                return (
                  <div key={id} className={cn('rounded-2xl border-2 transition', on ? 'border-fresh bg-fresh-50/50' : 'border-line')}>
                    <button type="button" role="radio" aria-checked={on} onClick={() => setPayment(id)} className="flex w-full items-center gap-3 p-3.5 text-left">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-bold">{title}</span>
                        <span className="block text-xs text-muted">{copy}</span>
                      </span>
                      <span className={cn('grid h-5 w-5 place-items-center rounded-full border-2', on ? 'border-fresh' : 'border-line')}>
                        {on && <span className="h-2.5 w-2.5 rounded-full bg-fresh" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && id === 'upi' && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="flex flex-wrap gap-2 px-3.5 pb-3.5">
                            {UPI_APPS.map((a) => (
                              <button key={a} type="button" onClick={() => setUpiApp(a)} className={cn('rounded-xl border px-3 py-2 text-xs font-bold', upiApp === a ? 'border-ink bg-ink text-white' : 'border-line bg-white')}>
                                {a}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                      {on && id === 'card' && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <p className="mx-3.5 mb-3.5 rounded-xl bg-white p-3 text-xs text-muted">
                            You’ll see a simulated secure-payment step after tapping Place Order. No card details are collected in this prototype.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-[100px] lg:self-start">
          <section className="rounded-3xl border border-line p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold">Order summary</h2>
              <Link to="/cart" className="text-sm font-bold text-fresh">Edit</Link>
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <Timer className="h-3.5 w-3.5" /> Arriving in ~{location.eta} minutes · {bill.itemCount} items
            </p>
            <ul className="mt-3 max-h-64 space-y-2.5 overflow-y-auto pr-1">
              {resolved.map((l) => (
                <li key={l.key} className="flex items-center gap-3">
                  <span className="h-12 w-12 shrink-0 rounded-xl bg-surface">
                    <ProductArt product={l.product} variant={l.variant} shadow={false} className="h-full w-full" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{l.product.name}</span>
                    <span className="text-xs text-muted">{l.variant.size} × {l.qty}</span>
                  </span>
                  <span className="text-sm font-bold">{formatPrice(l.variant.price * l.qty)}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="overflow-hidden rounded-3xl border border-line">
            <BillDetails bill={bill} />
          </div>
          <div className="pb-safe fixed inset-x-0 bottom-16 z-30 border-t border-line bg-white p-3 md:static md:border-0 md:p-0">
            <button
              type="button"
              onClick={placeOrder}
              disabled={!!processing}
              className="flex h-14 w-full items-center justify-between rounded-2xl bg-fresh px-5 text-white shadow-sm transition hover:bg-fresh-dark disabled:opacity-70"
            >
              <span className="text-left leading-tight">
                <span className="block text-lg font-extrabold">{formatPrice(bill.grandTotal)}</span>
                <span className="block text-[11px] uppercase tracking-wide text-white/80">{payment === 'cod' ? 'Pay on delivery' : payment === 'upi' ? `via ${upiApp}` : 'via card'}</span>
              </span>
              <span className="text-base font-extrabold">Place Order ›</span>
            </button>
          </div>
        </aside>
      </div>

      {createPortal(
        <AnimatePresence>
          {processing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-6 backdrop-blur-sm" role="alertdialog" aria-live="assertive">
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-sm rounded-3xl bg-white p-8 text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-fresh" />
                <p className="mt-4 text-lg font-extrabold">{processing === 'paying' ? `Confirming payment${payment === 'upi' ? ` on ${upiApp}` : ''}…` : 'Placing your order…'}</p>
                <p className="mt-1 text-sm text-muted">Simulated for this prototype. Please don’t close this window.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
