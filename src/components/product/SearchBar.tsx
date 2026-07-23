import { FiSearch, FiX } from 'react-icons/fi';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search products...',
}: SearchBarProps) {
  return (
    <div className="glass flex items-center gap-2 rounded-full px-4 py-2.5">
      <FiSearch className="text-zinc-500" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
        >
          <FiX />
        </button>
      )}
    </div>
  );
}