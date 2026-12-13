import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { useUIStore } from '@/store/uiStore';
import { Drawer } from '../common/Overlay';
import { CartContents } from './CartContents';

export function CartDrawer() {
  const open = useUIStore((s) => s.cartOpen);
  const close = useUIStore((s) => s.closeCart);
  const isDesktop = useIsDesktop();
  const { pathname } = useLocation();

  // Close on navigation.
  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <Drawer open={open} onClose={close} title="My Cart" side={isDesktop ? 'right' : 'bottom'} className={isDesktop ? '' : 'h-[88vh]'}>
      <div className="flex items-center justify-between border-b border-line bg-white px-4 py-4">
        <h2 className="text-lg font-extrabold">My Cart</h2>
        <button type="button" onClick={close} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-surface">
          <X className="h-5 w-5" />
        </button>
      </div>
      <CartContents onNavigate={close} />
    </Drawer>
  );
}
