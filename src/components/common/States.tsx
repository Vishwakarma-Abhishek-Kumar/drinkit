import { motion } from 'framer-motion';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface EmptyProps {
  icon?: ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, message, actionLabel, actionTo, onAction }: EmptyProps) {
  const btn = 'inline-flex h-11 items-center justify-center rounded-xl bg-fresh px-6 font-bold text-white shadow-sm transition hover:bg-fresh-dark';
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-sm flex-col items-center px-6 py-14 text-center"
    >
      {icon && <div className="mb-5">{icon}</div>}
      <h2 className="text-xl font-extrabold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} onClick={onAction} className={`${btn} mt-6`}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionTo && onAction && (
        <button type="button" onClick={onAction} className={`${btn} mt-6`}>
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading drinks.', onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center px-6 py-14 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-berry/10 text-berry">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h2 className="mt-4 text-lg font-extrabold">Oops! Spilled that one.</h2>
      <p className="mt-1.5 text-sm text-muted">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-ink px-5 text-sm font-bold transition hover:bg-ink hover:text-white"
        >
          <RotateCcw className="h-4 w-4" /> Try again
        </button>
      )}
    </div>
  );
}

/** Friendly illustrated empty glass used by cart/wishlist/search. */
export function EmptyGlass({ tone = '#16C2D5' }: { tone?: string }) {
  return (
    <svg viewBox="0 0 120 120" className="h-32 w-32" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#FFF4C2" />
      <path d="M36 30h48l-6 62a6 6 0 0 1-6 5.4H48a6 6 0 0 1-6-5.4z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <path d="M41.5 80h37l-1.2 12a3 3 0 0 1-3 2.7H45.7a3 3 0 0 1-3-2.7z" fill={tone} opacity=".85" />
      <path d="M70 18 62 44" stroke="#111" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="50" cy="60" r="2.5" fill="#111" />
      <circle cx="70" cy="60" r="2.5" fill="#111" />
      <path d="M52 70q8-5 16 0" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
