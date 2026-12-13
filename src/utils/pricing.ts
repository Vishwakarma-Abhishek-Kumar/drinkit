import type { BillBreakdown, ResolvedCartLine } from '@/types';

export const FREE_DELIVERY_THRESHOLD = 199;
export const DELIVERY_FEE = 25;
export const HANDLING_FEE = 4;

export interface Coupon {
  code: string;
  title: string;
  description: string;
  minOrder: number;
  /** Returns discount in rupees for a given subtotal. */
  apply: (subtotal: number) => number;
}

export const COUPONS: Coupon[] = [
  { code: 'FIRSTSIP', title: 'Flat ₹50 off', description: 'On orders above ₹299', minOrder: 299, apply: () => 50 },
  { code: 'CHILL10', title: '10% off up to ₹75', description: 'On orders above ₹199', minOrder: 199, apply: (s) => Math.min(75, Math.round(s * 0.1)) },
  { code: 'PARTY100', title: 'Flat ₹100 off', description: 'On orders above ₹599', minOrder: 599, apply: () => 100 },
];

export const findCoupon = (code: string | null | undefined) =>
  code ? COUPONS.find((c) => c.code === code.trim().toUpperCase()) : undefined;

export function computeBill(lines: ResolvedCartLine[], couponCode?: string | null): BillBreakdown {
  const itemCount = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.variant.price * l.qty, 0);
  const mrpTotal = lines.reduce((n, l) => n + l.variant.mrp * l.qty, 0);
  const productSavings = mrpTotal - subtotal;
  const coupon = findCoupon(couponCode);
  const couponDiscount = coupon && subtotal >= coupon.minOrder ? coupon.apply(subtotal) : 0;
  const deliveryFee = itemCount === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const handlingFee = itemCount === 0 ? 0 : HANDLING_FEE;
  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee + handlingFee);
  return {
    itemCount,
    mrpTotal,
    subtotal,
    productSavings,
    couponDiscount,
    deliveryFee,
    handlingFee,
    grandTotal,
    totalSavings: productSavings + couponDiscount + (subtotal >= FREE_DELIVERY_THRESHOLD && itemCount > 0 ? DELIVERY_FEE : 0),
    freeDeliveryRemaining: Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal),
  };
}
