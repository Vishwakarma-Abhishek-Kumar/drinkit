import { Timer } from 'lucide-react';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { cn, discountPercent, formatPrice } from '@/utils/format';
import { AddToCart } from './AddToCart';
import { OfferBadge } from './OfferBadge';
import { ProductArt } from './ProductArt';
import { WishlistButton } from './WishlistButton';

interface Props {
  product: Product;
  className?: string;
}

function ProductCardBase({ product, className }: Props) {
  const variant = product.variants[0];
  const off = discountPercent(variant);

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-xl border border-line bg-white px-3 pb-3 pt-2.5 shadow-[0_0_10px_rgba(0,0,0,0.04)] transition hover:shadow-card',
        className,
      )}
    >
      {off > 0 && <OfferBadge percent={off} />}
      <Link to={`/product/${product.slug}`} className="flex flex-1 flex-col" aria-label={`${product.name}, ${variant.size}`}>
        <div className="mx-auto mb-2 aspect-square w-full max-w-[150px] overflow-hidden">
          <ProductArt product={product} className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]" />
        </div>
        <span className="mb-1.5 inline-flex w-fit items-center gap-1 rounded bg-surface px-1.5 py-[3px] text-[9px] font-extrabold uppercase leading-none text-ink-soft">
          <Timer className="h-2.5 w-2.5" strokeWidth={3} /> {product.deliveryMins} mins
        </span>
        <h3 className="line-clamp-2 h-9 text-[13px] font-semibold leading-[18px] text-ink">{product.name}</h3>
        <p className="mt-1 text-xs text-muted">{variant.size}</p>
      </Link>
      <div className="mt-3 flex items-center justify-between gap-1">
        <div className="leading-tight">
          <p className="text-[13px] font-bold">{formatPrice(variant.price)}</p>
          {off > 0 && <p className="text-xs text-muted line-through">{formatPrice(variant.mrp)}</p>}
        </div>
        <AddToCart product={product} variant={variant} />
      </div>
      <WishlistButton product={product} className="absolute right-2 top-2 opacity-100 shadow-none md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100 aria-pressed:opacity-100" />
    </article>
  );
}

export const ProductCard = memo(ProductCardBase);
