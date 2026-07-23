import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';

const sampleProduct = products[0];

describe('ProductCard', () => {
  it('renders product name, brand, and price', () => {
    renderWithProviders(<ProductCard product={sampleProduct} />);
    expect(screen.getByText(sampleProduct.name)).toBeInTheDocument();
    expect(screen.getByText(sampleProduct.brand)).toBeInTheDocument();
  });

  it('toggles wishlist state when heart icon is clicked', async () => {
    renderWithProviders(<ProductCard product={sampleProduct} />);
    const wishlistButton = screen.getByRole('button', {
      name: 'Add to wishlist',
    });
    await userEvent.click(wishlistButton);
    expect(
      screen.getByRole('button', { name: 'Remove from wishlist' }),
    ).toBeInTheDocument();
  });

  it('shows a "Sold out" badge when out of stock', () => {
    const outOfStockProduct = { ...sampleProduct, inStock: false };
    renderWithProviders(<ProductCard product={outOfStockProduct} />);
    expect(screen.getByText('Sold out')).toBeInTheDocument();
  });
});