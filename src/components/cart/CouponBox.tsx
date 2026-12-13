import { BadgePercent, Check, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cartStore';
import { COUPONS, findCoupon } from '@/utils/pricing';
import { cn, formatPrice } from '@/utils/format';

export function CouponBox({ subtotal }: { subtotal: number }) {
  const coupon = useCartStore((s) => s.coupon);
  const apply = useCartStore((s) => s.applyCoupon);
  const [code, setCode] = useState('');
  const active = findCoupon(coupon);

  const tryApply = (c: string) => {
    const found = findCoupon(c);
    if (!found) return toast.error('That coupon code isn’t valid');
    if (subtotal < found.minOrder) return toast.error(`Add ${formatPrice(found.minOrder - subtotal)} more to use ${found.code}`);
    apply(found.code);
    setCode('');
    toast.success(`${found.code} applied!`, { description: found.title });
  };

  return (
    <section className="rounded-2xl bg-white p-4" aria-label="Coupons">
      <h3 className="mb-3 flex items-center gap-2 font-extrabold">
        <BadgePercent className="h-5 w-5 text-sky" /> Coupons & offers
      </h3>
      {active ? (
        <div className="flex items-center justify-between rounded-xl border border-dashed border-fresh bg-fresh-50 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-fresh" />
            <div>
              <p className="text-sm font-extrabold">{active.code}</p>
              <p className="text-xs text-muted">{subtotal >= active.minOrder ? active.title : `Needs ${formatPrice(active.minOrder)} order`}</p>
            </div>
          </div>
          <button type="button" onClick={() => apply(null)} aria-label="Remove coupon" className="grid h-7 w-7 place-items-center rounded-full hover:bg-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (code.trim()) tryApply(code);
            }}
          >
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              aria-label="Coupon code"
              className="h-10 flex-1 rounded-xl border border-line px-3 text-sm font-semibold uppercase outline-none focus:border-ink/40"
            />
            <button type="submit" disabled={!code.trim()} className="h-10 rounded-xl bg-ink px-4 text-sm font-bold text-white disabled:opacity-40">
              Apply
            </button>
          </form>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
            {COUPONS.map((c) => {
              const eligible = subtotal >= c.minOrder;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => tryApply(c.code)}
                  className={cn('shrink-0 rounded-xl border px-3 py-2 text-left transition', eligible ? 'border-sky/40 bg-sky/5 hover:bg-sky/10' : 'border-line opacity-70')}
                >
                  <p className="text-xs font-extrabold">{c.code}</p>
                  <p className="text-[11px] text-muted">
                    {c.title} · {c.description.replace('On orders ', '')}
                  </p>
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
