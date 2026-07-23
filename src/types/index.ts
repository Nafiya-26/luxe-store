import type { Category, Product } from '@/types/product';

export type { Category, Product };

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest';

export interface FilterState {
  category: Category | 'all';
  sort: SortOption;
  maxPrice: number;
  query: string;
}

export type Theme = 'light' | 'dark';