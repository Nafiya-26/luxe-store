import { createContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/utils/constants';
import type { Product } from '@/types';

interface WishlistContextValue {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  totalItems: number;
}

export const WishlistContext = createContext<WishlistContextValue | undefined>(
  undefined,
);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<Product[]>(
    STORAGE_KEYS.wishlist,
    [],
  );

  const toggleWishlist = (product: Product): void => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isWishlisted = (productId: string): boolean =>
    items.some((item) => item.id === productId);

  const totalItems = useMemo(() => items.length, [items]);

  return (
    <WishlistContext.Provider
      value={{ items, toggleWishlist, isWishlisted, totalItems }}
    >
      {children}
    </WishlistContext.Provider>
  );
}