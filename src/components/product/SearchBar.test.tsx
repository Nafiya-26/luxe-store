import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SearchBar } from '@/components/product/SearchBar';

describe('SearchBar', () => {
  it('calls onChange with typed value', async () => {
    const handleChange = vi.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    await userEvent.type(screen.getByLabelText('Search products'), 'watch');
    expect(handleChange).toHaveBeenCalled();
  });

  it('shows a clear button only when there is a value', () => {
    const { rerender } = render(<SearchBar value="" onChange={vi.fn()} />);
    expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument();

    rerender(<SearchBar value="phone" onChange={vi.fn()} />);
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
  });
});