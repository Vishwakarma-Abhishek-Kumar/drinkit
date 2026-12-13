import type { ReactNode } from 'react';
import { Bike, Info, Package, ReceiptText, ShoppingBag, Tag } from 'lucide-react';
import type { BillBreakdown } from '@/types';
import { DELIVERY_FEE } from '@/utils/pricing';
import { formatPrice } from '@/utils/format';

function Row({ icon, label, value, strike, accent }: { icon: ReactNode; label: string; value: string; strike?: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-ink-soft">
        {icon}
        {label}
      </span>
      <span className={accent ? 'font-bold text-fresh' : 'font-semibold'}>
        {strike && <span className="mr-1.5 font-normal text-muted line-through">{strike}</span>}
        {value}
      </span>
    </div>
  );
}

export function BillDetails({ bill }: { bill: BillBreakdown }) {
  const ic = 'h-4 w-4';
  return (
    <section className="rounded-2xl bg-white p-4" aria-label="Bill details">
      <h3 className="mb-3 font-extrabold">Bill details</h3>
      <div className="space-y-2.5">
        <Row icon={<ReceiptText className={ic} />} label="Items total" value={formatPrice(bill.subtotal)} strike={bill.productSavings ? formatPrice(bill.mrpTotal) : undefined} />
        {bill.productSavings > 0 && <Row icon={<Tag className={ic} />} label="Product discount" value={`−${formatPrice(bill.productSavings)}`} accent />}
        {bill.couponDiscount > 0 && <Row icon={<Tag className={ic} />} label="Coupon discount" value={`−${formatPrice(bill.couponDiscount)}`} accent />}
        <Row
          icon={<Bike className={ic} />}
          label="Delivery fee"
          value={bill.deliveryFee ? formatPrice(bill.deliveryFee) : 'FREE'}
          strike={bill.deliveryFee ? undefined : formatPrice(DELIVERY_FEE)}
          accent={!bill.deliveryFee}
        />
        <Row icon={<Package className={ic} />} label="Handling fee" value={formatPrice(bill.handlingFee)} />
        <div className="flex items-center justify-between border-t border-dashed border-line pt-3 text-base font-extrabold">
          <span className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" /> Grand total
          </span>
          <span>{formatPrice(bill.grandTotal)}</span>
        </div>
      </div>
      {bill.totalSavings > 0 && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-sky/10 px-3 py-2 text-sm font-bold text-sky">
          <Info className="h-4 w-4" /> You’re saving {formatPrice(bill.totalSavings)} on this order
        </div>
      )}
    </section>
  );
}
