import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_LOCATION } from '@/data/locations';
import type { Address, DeliveryLocation, Order, User } from '@/types';

interface UserState {
  user: User | null;
  location: DeliveryLocation;
  savedAddress: Address | null;
  wishlist: string[];
  recentSearches: string[];
  recentlyViewed: string[];
  orders: Order[];
  login: (user: User) => void;
  updateUser: (patch: Partial<User>) => void;
  logout: () => void;
  setLocation: (loc: DeliveryLocation) => void;
  saveAddress: (a: Address) => void;
  toggleWishlist: (productId: string) => boolean;
  addRecentSearch: (term: string) => void;
  removeRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  addRecentlyViewed: (productId: string) => void;
  addOrder: (o: Order) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      location: DEFAULT_LOCATION,
      savedAddress: null,
      wishlist: [],
      recentSearches: [],
      recentlyViewed: [],
      orders: [],
      login: (user) => set({ user }),
      updateUser: (patch) => set((s) => (s.user ? { user: { ...s.user, ...patch } } : s)),
      logout: () => set({ user: null }),
      setLocation: (location) => set({ location }),
      saveAddress: (savedAddress) => set({ savedAddress }),
      toggleWishlist: (id) => {
        const has = get().wishlist.includes(id);
        set((s) => ({ wishlist: has ? s.wishlist.filter((x) => x !== id) : [id, ...s.wishlist] }));
        return !has;
      },
      addRecentSearch: (term) => {
        const t = term.trim();
        if (!t) return;
        set((s) => ({
          recentSearches: [t, ...s.recentSearches.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 8),
        }));
      },
      removeRecentSearch: (term) => set((s) => ({ recentSearches: s.recentSearches.filter((x) => x !== term) })),
      clearRecentSearches: () => set({ recentSearches: [] }),
      addRecentlyViewed: (id) =>
        set((s) => ({ recentlyViewed: [id, ...s.recentlyViewed.filter((x) => x !== id)].slice(0, 12) })),
      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders].slice(0, 30) })),
    }),
    { name: 'drinkit-user', version: 1 },
  ),
);

export const useIsWishlisted = (id: string) => useUserStore((s) => s.wishlist.includes(id));
