import { memo } from 'react';
import type { Product, ProductVariant } from '@/types';
import { visualForVariant } from '@/utils/visual';
import { BRAND_LOGO } from './BrandLogo';
import { ProductImage } from './ProductImage';

/** Brand-accurate pack illustration for a product (and, optionally, a specific size). */
function ProductArtBase({ product, variant, className, shadow = true }: { product: Product; variant?: ProductVariant; className?: string; shadow?: boolean }) {
  const visual = visualForVariant(product, variant ?? product.variants[0]);
  return <ProductImage visual={visual.logo ? visual : { ...visual, logo: BRAND_LOGO[product.brand] }} alt={`${product.brand} ${product.name}`} shadow={shadow} className={className} />;
}

export const ProductArt = memo(ProductArtBase);
