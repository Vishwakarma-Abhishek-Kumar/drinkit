import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Search, TrendingUp, X } from 'lucide-react';
import { useDeferredValue, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { EmptyGlass, EmptyState } from '@/components/common/States';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductImage } from '@/components/product/ProductImage';
import { ProductArt } from '@/components/product/ProductArt';
import { ProductRail } from '@/components/product/ProductRail';
import { CATEGORIES } from '@/data/categories';
import { BRANDS, PRODUCT_BY_ID, TRENDING_SEARCHES } from '@/data/products';
import { queryProducts } from '@/services/api';
import { useUserStore } from '@/store/userStore';
import type { Product } from '@/types';
import { formatPrice } from '@/utils/format';

function Highlight({ text, query }: { text: string; query: string }) {
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (!query || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-brand-200 font-extrabold text-ink">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('q') ?? '';
  const q = useDeferredValue(raw.trim());
  const navigate = useNavigate();
  const recent = useUserStore((s) => s.recentSearches);
  const addRecent = useUserStore((s) => s.addRecentSearch);
  const removeRecent = useUserStore((s) => s.removeRecentSearch);
  const clearRecent = useUserStore((s) => s.clearRecentSearches);
  const viewedIds = useUserStore((s) => s.recentlyViewed);

  const results = useMemo(() => (q ? queryProducts({ q }) : []), [q]);
  const brandHits = useMemo(() => (q ? BRANDS.filter((b) => b.toLowerCase().includes(q.toLowerCase())).slice(0, 4) : []), [q]);
  const catHits = useMemo(() => (q ? CATEGORIES.filter((c) => c.id !== 'all' && c.name.toLowerCase().includes(q.toLowerCase())).slice(0, 3) : []), [q]);
  const viewed = useMemo(() => viewedIds.map((id) => PRODUCT_BY_ID.get(id)).filter((p): p is Product => !!p), [viewedIds]);

  const runSearch = (term: string) => {
    addRecent(term);
    setParams({ q: term }, { replace: true });
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-4 md:px-5 lg:px-8">
      {!q ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-7">
          {recent.length > 0 && (
            <section>
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="text-base font-extrabold md:text-lg">Recent searches</h2>
                <button type="button" onClick={clearRecent} className="text-sm font-bold text-fresh">
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recent.map((r) => (
                  <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-line py-1.5 pl-3 pr-1.5 text-sm font-semibold">
                    <Clock className="h-3.5 w-3.5 text-muted" />
                    <button type="button" onClick={() => runSearch(r)}>
                      {r}
                    </button>
                    <button type="button" onClick={() => removeRecent(r)} aria-label={`Remove ${r} from recent searches`} className="grid h-5 w-5 place-items-center rounded-full hover:bg-surface">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2 className="mb-2.5 flex items-center gap-2 text-base font-extrabold md:text-lg">
              <TrendingUp className="h-5 w-5 text-berry" /> Trending searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((t) => (
                <button key={t} type="button" onClick={() => runSearch(t)} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold transition hover:bg-brand-100">
                  <Search className="h-3.5 w-3.5 text-muted" /> {t}
                </button>
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-2.5 text-base font-extrabold md:text-lg">Popular categories</h2>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11">
              {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                <Link key={c.id} to={`/products?category=${c.id}`} className="group flex flex-col items-center gap-1.5 text-center">
                  <span className="grid aspect-square w-full place-items-center rounded-2xl" style={{ background: c.bg }}>
                    <ProductImage visual={c.visual} alt="" shadow={false} className="h-[85%] w-[85%] transition group-hover:scale-110" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">{c.name}</span>
                </Link>
              ))}
            </div>
          </section>
          {viewed.length > 0 && <ProductRail title="Recently viewed" products={viewed} />}
        </motion.div>
      ) : (
        <div>
          {(brandHits.length > 0 || catHits.length > 0 || results.length > 0) && (
            <ul className="mb-5 divide-y divide-line overflow-hidden rounded-2xl border border-line" aria-label="Search suggestions">
              {catHits.map((c) => (
                <li key={c.id}>
                  <Link to={`/products?category=${c.id}`} onClick={() => addRecent(q)} className="flex items-center gap-3 px-3 py-2.5 hover:bg-surface">
                    <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: c.bg }}>
                      <ProductImage visual={c.visual} alt="" shadow={false} className="h-9 w-9" />
                    </span>
                    <span className="flex-1 text-sm">
                      <Highlight text={c.name} query={q} /> <span className="text-muted">in Categories</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted" />
                  </Link>
                </li>
              ))}
              {brandHits.map((b) => (
                <li key={b}>
                  <Link to={`/products?brand=${encodeURIComponent(b)}`} onClick={() => addRecent(q)} className="flex items-center gap-3 px-3 py-2.5 hover:bg-surface">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-sm font-extrabold">{b[0]}</span>
                    <span className="flex-1 text-sm">
                      <Highlight text={b} query={q} /> <span className="text-muted">· Brand</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted" />
                  </Link>
                </li>
              ))}
              {results.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      addRecent(q);
                      navigate(`/product/${p.slug}`);
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-surface"
                  >
                    <span className="h-10 w-10 shrink-0 rounded-xl bg-surface">
                      <ProductArt product={p} shadow={false} className="h-full w-full" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm">
                      <span className="block truncate"><Highlight text={p.name} query={q} /></span>
                      <span className="text-xs text-muted">{p.variants[0].size} · {formatPrice(p.variants[0].price)}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {results.length > 0 ? (
            <>
              <h1 className="mb-3 text-lg font-extrabold md:text-xl">
                Showing results for “{q}” <span className="text-sm font-semibold text-muted">({results.length})</span>
              </h1>
              <ProductGrid products={results} columns="wide" />
            </>
          ) : (
            <EmptyState
              icon={<EmptyGlass tone="#FF4D6D" />}
              title={`No drinks found for “${q}”`}
              message="Check the spelling or try something like “cola”, “juice” or “energy”."
              actionLabel="Browse all drinks"
              actionTo="/products"
            />
          )}
        </div>
      )}
    </div>
  );
}
