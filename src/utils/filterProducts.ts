import type { FilterState, Product } from '@/types';

function matchesQuery(product: Product, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return (
    product.name.toLowerCase().includes(normalized) ||
    product.brand.toLowerCase().includes(normalized) ||
    product.category.toLowerCase().includes(normalized)
  );
}

function sortProducts(products: Product[], sort: FilterState['sort']): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort(
        (a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false),
      );
    case 'featured':
    default:
      return sorted.sort(
        (a, b) => Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false),
      );
  }
}

export function filterProducts(
  products: Product[],
  filters: FilterState,
): Product[] {
  const filtered = products.filter((product) => {
    const categoryMatches =
      filters.category === 'all' || product.category === filters.category;
    const priceMatches = product.price <= filters.maxPrice;
    const queryMatches = matchesQuery(product, filters.query);
    return categoryMatches && priceMatches && queryMatches;
  });

  return sortProducts(filtered, filters.sort);
}