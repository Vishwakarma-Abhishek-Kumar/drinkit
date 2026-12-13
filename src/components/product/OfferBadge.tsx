/** Blue ribbon with a zig-zag bottom edge, pinned to the card's top-left (quick-commerce style). */
export function OfferBadge({ percent, className = '' }: { percent: number; className?: string }) {
  return (
    <span className={`absolute left-2 top-0 z-10 w-[29px] ${className}`} aria-label={`${percent}% off`}>
      <svg viewBox="0 0 29 28" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M0 0h29v24l-3.6 4-3.6-4-3.6 4-3.6-4-3.6 4-3.6-4-3.6 4L0 24z" fill="#256fef" />
      </svg>
      <span className="relative block px-0.5 pb-2 pt-1 text-center text-[9px] font-extrabold leading-[10px] text-white">
        {percent}%<br />OFF
      </span>
    </span>
  );
}
