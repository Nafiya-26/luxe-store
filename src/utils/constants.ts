import type { Category, SortOption } from '@/types';

export const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: 'watches', label: 'Watches' },
  { value: 'laptops', label: 'Laptops' },
  { value: 'phones', label: 'Phones' },
  { value: 'accessories', label: 'Accessories' },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

export const MAX_PRICE_CEILING = 4000;

export const STORAGE_KEYS = {
  theme: 'luxe-theme',
  cart: 'luxe-cart',
  wishlist: 'luxe-wishlist',
} as const;