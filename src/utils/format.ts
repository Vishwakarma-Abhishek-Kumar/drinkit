import type { ProductVariant } from '@/types';

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export const formatPrice = (value: number) => `₹${inr.format(Math.round(value))}`;

export const discountPercent = (v: Pick<ProductVariant, 'price' | 'mrp'>) =>
  v.mrp > v.price ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;

export const cartKey = (productId: string, variantId: string) => `${productId}::${variantId}`;

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

export const generateOrderId = () => {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `DRK${stamp}${rand}`;
};

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');
