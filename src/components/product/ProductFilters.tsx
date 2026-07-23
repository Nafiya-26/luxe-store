import { CATEGORY_OPTIONS, MAX_PRICE_CEILING, SORT_OPTIONS } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';
import type { FilterState } from '@/types';

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  return (
    <div className="glass flex flex-col gap-6 rounded-2xl p-5">
      <div>
        <p className="mb-3 text-sm font-semibold">Category</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...filters, category: 'all' })}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
              filters.category === 'all'
                ? 'bg-hero-gradient text-white'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
            )}
          >
            All
          </button>
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange({ ...filters, category: option.value })}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                filters.category === option.value
                  ? 'bg-hero-gradient text-white'
                  : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold">Max price</span>
          <span className="text-zinc-500">
            {formatCurrency(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={MAX_PRICE_CEILING}
          step={50}
          value={filters.maxPrice}
          onChange={(event) =>
            onChange({ ...filters, maxPrice: Number(event.target.value) })
          }
          aria-label="Maximum price"
          className="w-full accent-purple-500"
        />
      </div>

      <div>
        <label htmlFor="sort-select" className="mb-2 block text-sm font-semibold">
          Sort by
        </label>
        <select
          id="sort-select"
          value={filters.sort}
          onChange={(event) =>
            onChange({
              ...filters,
              sort: event.target.value as FilterState['sort'],
            })
          }
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() =>
          onChange({
            category: 'all',
            sort: 'featured',
            maxPrice: MAX_PRICE_CEILING,
            query: filters.query,
          })
        }
        className="text-sm font-medium text-purple-500 hover:underline"
      >
        Reset filters
      </button>
    </div>
  );
}