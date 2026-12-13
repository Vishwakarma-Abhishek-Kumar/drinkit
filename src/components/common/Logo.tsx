import { Link } from 'react-router-dom';
import { cn } from '@/utils/format';

/** Original Drinkit mark: a tilted glass with an aqua pour + straw, beside a lowercase wordmark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#FFD233" />
      <path d="M21 15h22l-3.4 37.4A4 4 0 0 1 35.6 56h-7.2a4 4 0 0 1-4-3.6z" fill="#111" />
      <path d="M23.4 27h17.2l-2.1 23.4h-13z" fill="#16C2D5" />
      <circle cx="29" cy="36" r="1.8" fill="#fff" opacity=".85" />
      <circle cx="34.5" cy="43" r="1.3" fill="#fff" opacity=".7" />
      <path d="M39.5 6.5 33 21" stroke="#111" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Drinkit home" className={cn('flex shrink-0 items-center gap-2', className)}>
      <LogoMark className="h-9 w-9 md:h-10 md:w-10" />
      {!compact && (
        <span className="text-[26px] font-extrabold leading-none tracking-tight text-ink md:text-[28px]">
          drink<span className="text-fresh">it</span>
        </span>
      )}
    </Link>
  );
}
