export type Category = 'watches' | 'laptops' | 'phones' | 'accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  specs: Record<string, string>;
  colors: string[];
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}