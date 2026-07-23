import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductFilters } from '@/components/product/ProductFilters';
import { SearchBar } from '@/components/product/SearchBar';
import { products } from '@/data/products';
import { filterProducts } from '@/utils/filterProducts';
import { useDebounce } from '@/hooks/useDebounce';
import { MAX_PRICE_CEILING } from '@/utils/constants';
import type { Category, FilterState } from '@/types';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as Category | null;

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: categoryParam ?? 'all',
    sort: 'featured',
    maxPrice: MAX_PRICE_CEILING,
    query: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }));
    }
  }, [categoryParam]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [filters, debouncedQuery]);

  const results = useMemo(
    () => filterProducts(products, { ...filters, query: debouncedQuery }),
    [filters, debouncedQuery],
  );

  return (
    <div className="container-luxe py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">Shop All Products</h1>
        <div className="w-full sm:max-w-xs">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div>
          <ProductFilters filters={filters} onChange={setFilters} />
        </div>
        <ProductGrid products={results} isLoading={isLoading} />
      </div>
    </div>
  );
}