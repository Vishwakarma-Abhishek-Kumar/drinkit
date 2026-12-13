import { create } from 'zustand';

interface UIState {
  cartOpen: boolean;
  locationOpen: boolean;
  loginOpen: boolean;
  /** Where to go once login completes (e.g. /checkout). */
  afterLogin: string | null;
  openCart: () => void;
  closeCart: () => void;
  openLocation: () => void;
  closeLocation: () => void;
  openLogin: (afterLogin?: string) => void;
  closeLogin: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  cartOpen: false,
  locationOpen: false,
  loginOpen: false,
  afterLogin: null,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  openLocation: () => set({ locationOpen: true }),
  closeLocation: () => set({ locationOpen: false }),
  openLogin: (afterLogin) => set({ loginOpen: true, afterLogin: afterLogin ?? null }),
  closeLogin: () => set({ loginOpen: false }),
}));
