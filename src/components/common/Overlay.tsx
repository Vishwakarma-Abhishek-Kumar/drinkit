import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/format';

function useLockScroll(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
}

interface BaseProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  className?: string;
}

/** Centred dialog on desktop, bottom sheet on mobile. */
export function Modal({ open, onClose, children, title, className }: BaseProps) {
  useLockScroll(open, onClose);
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
          <motion.div
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={cn(
              'relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-pop sm:max-w-lg sm:rounded-3xl',
              className,
            )}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface text-ink transition hover:bg-line"
            >
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Side drawer (right on desktop) or bottom sheet (`side="bottom"`). */
export function Drawer({ open, onClose, children, title, className, side = 'right' }: BaseProps & { side?: 'right' | 'left' | 'bottom' }) {
  useLockScroll(open, onClose);
  const variants = {
    right: { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' }, pos: 'right-0 top-0 h-full w-full max-w-md' },
    left: { initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' }, pos: 'left-0 top-0 h-full w-[86%] max-w-sm' },
    bottom: { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' }, pos: 'bottom-0 left-0 max-h-[88vh] w-full rounded-t-3xl' },
  }[side];
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65]">
          <motion.div
            className="absolute inset-0 bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={{ type: 'spring', damping: 32, stiffness: 330 }}
            className={cn('absolute flex flex-col overflow-hidden bg-surface shadow-pop', variants.pos, className)}
          >
            {children}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
