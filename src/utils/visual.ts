import type { Product, ProductVariant, ProductVisual } from '@/types';

/** Packaging changes with size: "300 ml Can" is a can even if the hero pack is a bottle, and vice-versa. */
export function visualForVariant(product: Product, variant?: ProductVariant): ProductVisual {
  const v = product.visual;
  if (!variant) return v;
  const size = variant.size.toLowerCase();
  const isCanSize = size.includes('can');
  if (isCanSize && v.shape === 'pet') return { ...v, shape: 'can' };
  if (!isCanSize && (v.shape === 'can') && /\d\s*(ml|l)\b/.test(size) && product.variants.some((x) => x.size.toLowerCase().includes('can')) && /(\d\.\d+\s*l|[5-9]\d\d\s*ml|\d\s*l)\b/.test(size))
    return { ...v, shape: 'pet', liquid: v.liquid ?? '#2B1308', cap: v.cap ?? v.body };
  return v;
}
