import { motion } from 'framer-motion';
import { Check, ChevronRight, Minus, Plus, Share2, ShieldCheck, Snowflake, Star, Timer, Undo2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyGlass, EmptyState, ErrorState } from '@/components/common/States';
import { ProductArt } from '@/components/product/ProductArt';
import { ProductRail } from '@/components/product/ProductRail';
import { DetailSkeleton } from '@/components/product/Skeletons';
import { WishlistButton } from '@/components/product/WishlistButton';
import { CATEGORY_MAP } from '@/data/categories';
import { PRODUCT_BY_ID } from '@/data/products';
import { notifyAdded } from '@/hooks/useCartActions';
import { useAsync } from '@/hooks/useAsync';
import { api, frequentlyBoughtWith, similarProducts } from '@/services/api';
import { MAX_QTY, useCartStore, useLineQty } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import type { Product } from '@/types';
import { cn, discountPercent, formatPrice } from '@/utils/format';

function FrequentlyBought({ product }: { product: Product }) {
  const others = useMemo(() => frequentlyBoughtWith(product), [product]);
  const bundle = [product, ...others];
  const [picked, setPicked] = useState<string[]>(() => bundle.map((p) => p.id));
  const add = useCartStore((s) => s.add);
  useEffect(() => setPicked([product, ...others].map((p) => p.id)), [product, others]);

  if (!others.length) return null;
  const chosen = bundle.filter((p) => picked.includes(p.id));
  const total = chosen.reduce((n, p) => n + p.variants[0].price, 0);
  const mrp = chosen.reduce((n, p) => n + p.variants[0].mrp, 0);

  return (
    <section className="rounded-3xl border border-line p-4 md:p-6" aria-label="Frequently bought together">
      <h2 className="text-lg font-extrabold md:text-xl">Frequently bought together</h2>
      <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
          {bundle.map((p, i) => {
            const on = picked.includes(p.id);
            return (
              <div key={p.id} className="flex items-center gap-2">
                {i > 0 && <Plus className="h-4 w-4 shrink-0 text-muted" />}
                <button
                  type="button"
                  onClick={() => setPicked((s) => (on ? s.filter((x) => x !== p.id) : [...s, p.id]))}
                  aria-pressed={on}
                  className={cn('relative w-[112px] shrink-0 rounded-2xl border-2 p-2 text-left transition', on ? 'border-fresh' : 'border-line opacity-60')}
                >
                  <span className={cn('absolute right-1.5 top-1.5 z-10 grid h-5 w-5 place-items-center rounded-md border-2', on ? 'border-fresh bg-fresh text-white' : 'border-line bg-white')}>
                    {on && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className="block aspect-square rounded-xl bg-surface">
                    <ProductArt product={p} shadow={false} className="h-full w-full p-1" />
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-[11px] font-semibold leading-4">{p.name}</span>
                  <span className="text-xs font-extrabold">{formatPrice(p.variants[0].price)}</span>
                </button>
              </div>
            );
          })}
        </div>
        <div className="shrink-0 md:w-56">
          <p className="text-sm text-muted">Total for {chosen.length} item{chosen.length === 1 ? '' : 's'}</p>
          <p className="text-2xl font-extrabold">
            {formatPrice(total)} {mrp > total && <span className="text-sm font-normal text-muted line-through">{formatPrice(mrp)}</span>}
          </p>
          <button
            type="button"
            disabled={!chosen.length}
            onClick={() => {
              chosen.forEach((p) => add(p.id, p.variants[0].id));
              toast.success(`Added ${chosen.length} item${chosen.length === 1 ? '' : 's'} to cart`);
            }}
            className="mt-2 h-11 w-full rounded-xl bg-fresh font-extrabold text-white transition hover:bg-fresh-dark disabled:opacity-40"
          >
            Add {chosen.length === bundle.length ? 'all' : 'selected'} to cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default function ProductDetailPage() {
  const { slug = '' } = useParams();
  const { data: product, loading, error, retry } = useAsync(() => api.getProduct(slug), [slug]);
  const addViewed = useUserStore((s) => s.addRecentlyViewed);
  const viewedIds = useUserStore((s) => s.recentlyViewed);
  const [variantId, setVariantId] = useState<string>('');
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);

  useEffect(() => {
    if (product) {
      addViewed(product.id);
      setVariantId(product.variants[0].id);
      setQty(1);
    }
  }, [product, addViewed]);

  const variant = product?.variants.find((v) => v.id === variantId) ?? product?.variants[0];
  const inCart = useLineQty(product?.id ?? '', variant?.id ?? '');
  const similar = useMemo(() => (product ? similarProducts(product) : []), [product]);
  const recent = useMemo(
    () => viewedIds.filter((id) => id !== product?.id).map((id) => PRODUCT_BY_ID.get(id)).filter((p): p is Product => !!p),
    [viewedIds, product],
  );

  if (loading) return <div className="mx-auto max-w-[1200px] px-4 py-6 md:px-8"><DetailSkeleton /></div>;
  if (error) return <ErrorState onRetry={retry} />;
  if (!product || !variant)
    return <EmptyState icon={<EmptyGlass tone="#FF4D6D" />} title="Drink not found" message="This product may have been moved or is no longer available." actionLabel="Browse all drinks" actionTo="/products" />;

  const cat = CATEGORY_MAP[product.category];
  const off = discountPercent(variant);
  const room = MAX_QTY - inCart;

  const addToCart = () => {
    const n = Math.min(qty, room);
    if (n <= 0) return toast.error(`You already have the maximum (${MAX_QTY}) in your cart`);
    add(product.id, variant.id, n);
    notifyAdded(product, variant, n);
    setQty(1);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, text: `${product.name} on Drinkit`, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard');
      }
    } catch {
      /* user dismissed share sheet */
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-32 pt-4 md:px-8 md:pb-10">
      <nav aria-label="Breadcrumb" className="mb-4 hidden items-center gap-1 text-xs text-muted md:flex">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/products?category=${cat.id}`} className="hover:text-ink">{cat.name}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="md:sticky md:top-[110px] md:self-start">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-line" style={{ background: `radial-gradient(circle at 50% 40%, #ffffff 0%, ${cat.bg} 85%)` }}>
            <motion.div key={variant.id} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="h-full w-full">
              <ProductArt product={product} variant={variant} className="h-full w-full p-6" />
            </motion.div>
            {off > 0 && <span className="absolute left-4 top-4 rounded-lg bg-sky px-2 py-1 text-xs font-extrabold text-white">{off}% OFF</span>}
            <div className="absolute right-4 top-4 flex flex-col gap-2">
              <WishlistButton product={product} size="lg" />
              <button type="button" onClick={share} aria-label="Share product" className="grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-sm transition hover:scale-105">
                <Share2 className="h-5 w-5 text-ink/70" />
              </button>
            </div>
          </div>
          <div className="mt-4 hidden grid-cols-3 gap-3 md:grid">
            {[
              { icon: Timer, title: 'Superfast delivery', copy: `At your door in ~${product.deliveryMins} mins` },
              { icon: Snowflake, title: 'Delivered chilled', copy: 'Cold-chain from store to door' },
              { icon: Undo2, title: 'Easy returns', copy: 'Damaged? Instant refund' },
            ].map(({ icon: Icon, title, copy }) => (
              <div key={title} className="rounded-2xl bg-surface p-3">
                <Icon className="h-5 w-5" />
                <p className="mt-1.5 text-xs font-extrabold">{title}</p>
                <p className="text-[11px] text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div>
          <Link to={`/products?brand=${encodeURIComponent(product.brand)}`} className="text-sm font-bold text-fresh hover:underline">
            {product.brand} ›
          </Link>
          <h1 className="mt-1 text-2xl font-extrabold leading-tight md:text-3xl">{product.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1 rounded-md bg-fresh px-1.5 py-0.5 text-xs font-bold text-white">
              {product.rating} <Star className="h-3 w-3 fill-white" />
            </span>
            <span className="text-muted">{product.ratingCount.toLocaleString('en-IN')} ratings</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-xs font-bold">
              <Timer className="h-3.5 w-3.5" /> {product.deliveryMins} MINS
            </span>
          </div>

          <div className="mt-5">
            <p className="text-sm font-bold">Select size</p>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {product.variants.map((v) => {
                const active = v.id === variant.id;
                const vOff = discountPercent(v);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    aria-pressed={active}
                    className={cn('relative overflow-hidden rounded-2xl border-2 p-3 text-left transition', active ? 'border-fresh bg-fresh-50' : 'border-line hover:border-ink/30')}
                  >
                    {vOff > 0 && <span className="absolute right-0 top-0 rounded-bl-lg bg-sky px-1.5 py-0.5 text-[10px] font-extrabold text-white">{vOff}% OFF</span>}
                    <p className="text-sm font-bold">{v.size}</p>
                    <p className="mt-0.5 text-sm font-extrabold">
                      {formatPrice(v.price)} {vOff > 0 && <span className="text-xs font-normal text-muted line-through">{formatPrice(v.mrp)}</span>}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <p className="text-3xl font-extrabold">{formatPrice(variant.price)}</p>
            {off > 0 && (
              <>
                <p className="pb-1 text-base text-muted line-through">MRP {formatPrice(variant.mrp)}</p>
                <p className="pb-1 text-sm font-extrabold text-sky">Save {formatPrice(variant.mrp - variant.price)}</p>
              </>
            )}
          </div>
          <p className="text-xs text-muted">(Inclusive of all taxes)</p>

          {/* Quantity + add (fixed bar on mobile) */}
          <div className="pb-safe fixed inset-x-0 bottom-16 z-30 flex items-center gap-3 border-t border-line bg-white p-3 md:static md:mt-5 md:border-0 md:p-0">
            <div className="flex h-12 items-center rounded-xl border border-line">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity" className="grid h-full w-11 place-items-center disabled:opacity-30">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-extrabold tabular-nums" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(Math.max(1, room), q + 1))} disabled={qty >= room} aria-label="Increase quantity" className="grid h-full w-11 place-items-center disabled:opacity-30">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={addToCart}
              disabled={room <= 0}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-fresh font-extrabold text-white shadow-sm transition hover:bg-fresh-dark disabled:opacity-50 md:max-w-xs"
            >
              Add to cart · {formatPrice(variant.price * qty)}
            </motion.button>
          </div>
          {inCart > 0 && (
            <p className="mt-2 text-sm font-semibold text-fresh">
              <Check className="mr-1 inline h-4 w-4" />
              {inCart} in your cart ·{' '}
              <Link to="/cart" className="underline">
                View cart
              </Link>
            </p>
          )}

          <ul className="mt-6 flex flex-wrap gap-2">
            {product.highlights.map((h) => (
              <li key={h} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-ink-soft">
                {h}
              </li>
            ))}
          </ul>

          <section className="mt-6 space-y-5 rounded-3xl border border-line p-5">
            <div>
              <h2 className="font-extrabold">Product details</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{product.description}</p>
            </div>
            {product.nutrition && (
              <div>
                <h3 className="text-sm font-extrabold">Nutritional information <span className="font-normal text-muted">(per 100 ml / serving)</span></h3>
                <dl className="mt-2 divide-y divide-line overflow-hidden rounded-xl border border-line text-sm">
                  {product.nutrition.map((n) => (
                    <div key={n.label} className="flex justify-between px-3 py-2">
                      <dt className="text-muted">{n.label}</dt>
                      <dd className="font-semibold">{n.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {product.ingredients && (
              <div>
                <h3 className="text-sm font-extrabold">Ingredients</h3>
                <p className="mt-1 text-sm text-ink-soft">{product.ingredients}</p>
              </div>
            )}
            {product.storage && (
              <div>
                <h3 className="text-sm font-extrabold">Storage instructions</h3>
                <p className="mt-1 text-sm text-ink-soft">{product.storage}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-muted">Brand</p><p className="font-semibold">{product.brand}</p></div>
              <div><p className="text-muted">Category</p><p className="font-semibold">{cat.name}</p></div>
              <div><p className="text-muted">Unit</p><p className="font-semibold">{variant.size}</p></div>
              <div><p className="text-muted">Shelf life</p><p className="font-semibold">{product.category === 'milk-dairy' ? '3–180 days' : '6–12 months'}</p></div>
            </div>
            <p className="flex items-start gap-2 text-xs text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Images are illustrative pack renders. Always read the label on the product for the most accurate information.
            </p>
          </section>
        </div>
      </div>

      <div className="mt-8 space-y-2">
        <FrequentlyBought product={product} />
        <ProductRail title="Similar products" subtitle={`More from ${cat.name} & ${product.brand}`} products={similar} seeAllTo={`/products?category=${cat.id}`} />
        {recent.length > 0 && <ProductRail title="Recently viewed" products={recent} />}
      </div>
    </div>
  );
}
