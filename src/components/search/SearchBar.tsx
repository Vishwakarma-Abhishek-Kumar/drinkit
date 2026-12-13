import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Search, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useRotatingIndex } from '@/hooks/useRotatingText';
import { useUserStore } from '@/store/userStore';
import { cn } from '@/utils/format';

const PLACEHOLDERS = ['"Coca-Cola"', '"Energy Drinks"', '"Fresh Juices"', '"Cold Coffee"', '"Coconut Water"', '"Protein Shake"'];

/**
 * Header search. Outside /search it behaves like a button that opens the search page;
 * on /search it is the live input bound to the `q` URL param.
 */
export function SearchBar({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const onSearchPage = pathname === '/search';
  const value = onSearchPage ? params.get('q') ?? '' : '';
  const inputRef = useRef<HTMLInputElement>(null);
  const idx = useRotatingIndex(PLACEHOLDERS.length, 2200, value.length > 0);
  const addRecent = useUserStore((s) => s.addRecentSearch);

  useEffect(() => {
    if (onSearchPage) inputRef.current?.focus();
  }, [onSearchPage]);

  const setQuery = (q: string) => {
    const next = new URLSearchParams(params);
    if (q) next.set('q', q);
    else next.delete('q');
    setParams(next, { replace: true });
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) {
          addRecent(value);
          inputRef.current?.blur();
        }
      }}
      className={cn(
        'group relative flex h-12 w-full items-center gap-2 rounded-xl border border-line bg-surface px-3 transition focus-within:border-ink/30 focus-within:bg-white focus-within:shadow-card',
        className,
      )}
    >
      {onSearchPage ? (
        <button type="button" onClick={() => navigate(-1)} aria-label="Go back" className="grid h-8 w-8 place-items-center rounded-full hover:bg-line">
          <ArrowLeft className="h-5 w-5" />
        </button>
      ) : (
        <Search className="h-5 w-5 shrink-0 text-ink/70" />
      )}
      <div className="relative h-full flex-1">
        <input
          ref={inputRef}
          value={value}
          readOnly={!onSearchPage}
          onFocus={() => !onSearchPage && navigate('/search')}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search drinks"
          className="h-full w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-transparent"
          placeholder="Search drinks"
          enterKeyHint="search"
          autoComplete="off"
        />
        {!value && (
          <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-[15px] text-muted">
            <span className="mr-1">Search</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={idx}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="truncate"
              >
                {PLACEHOLDERS[idx]}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
      </div>
      {onSearchPage && value && (
        <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="grid h-7 w-7 place-items-center rounded-full bg-line">
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  );
}
