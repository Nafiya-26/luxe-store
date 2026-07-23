import { describe, expect, it } from 'vitest';
import { filterProducts } from '@/utils/filterProducts';
import { products } from '@/data/products';
import type { FilterState } from '@/types';

const baseFilters: FilterState = {
  category: 'all',
  sort: 'featured',
  maxPrice: 10000,
  query: '',
};

describe('filterProducts', () => {
  it('returns all products when no filters are applied', () => {
    const result = filterProducts(products, baseFilters);
    expect(result).toHaveLength(products.length);
  });

  it('filters by category', () => {
    const result = filterProducts(products, {
      ...baseFilters,
      category: 'watches',
    });
    expect(result.every((product) => product.category === 'watches')).toBe(true);
  });

  it('filters by max price', () => {
    const result = filterProducts(products, { ...baseFilters, maxPrice: 500 });
    expect(result.every((product) => product.price <= 500)).toBe(true);
  });

  it('filters by search query matching name or brand', () => {
    const result = filterProducts(products, {
      ...baseFilters,
      query: 'Nova Phone',
    });
    expect(result.length).toBeGreaterThan(0);
    expect(
      result.every((product) => product.name.includes('Nova Phone')),
    ).toBe(true);
  });

  it('returns an empty array when nothing matches', () => {
    const result = filterProducts(products, {
      ...baseFilters,
      query: 'nonexistent-product-xyz',
    });
    expect(result).toHaveLength(0);
  });

  it('sorts by price ascending', () => {
    const result = filterProducts(products, {
      ...baseFilters,
      sort: 'price-asc',
    });
    for (let i = 1; i < result.length; i += 1) {
      expect(result[i].price).toBeGreaterThanOrEqual(result[i - 1].price);
    }
  });

  it('sorts by price descending', () => {
    const result = filterProducts(products, {
      ...baseFilters,
      sort: 'price-desc',
    });
    for (let i = 1; i < result.length; i += 1) {
      expect(result[i].price).toBeLessThanOrEqual(result[i - 1].price);
    }
  });

  it('sorts by rating', () => {
    const result = filterProducts(products, { ...baseFilters, sort: 'rating' });
    for (let i = 1; i < result.length; i += 1) {
      expect(result[i].rating).toBeLessThanOrEqual(result[i - 1].rating);
    }
  });
});