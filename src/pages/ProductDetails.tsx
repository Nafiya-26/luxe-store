import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FiHeart, FiStar } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductGrid } from '@/components/product/ProductGrid';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0] ?? 'default',
  );

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = (): void => {
    addToCart(product, selectedColor, quantity);
    showToast(`${product.name} added to cart`, 'success');
  };

  return (
    <div className="container-luxe py-12">
      <nav className="mb-6 text-sm text-zinc-500">
        <Link to="/shop" className="hover:text-purple-500">
          Shop
        </Link>{' '}
        / <span className="capitalize">{product.category}</span> /{' '}
        <span className="text-zinc-900 dark:text-white">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="glass overflow-hidden rounded-2xl">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            {product.brand}
          </p>
          <h1 className="mb-2 text-2xl font-bold sm:text-3xl">
            {product.name}
          </h1>

          <div className="mb-4 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 text-gold-500">
              <FiStar />
              <span>{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-zinc-500">
              ({product.reviewCount} reviews)
            </span>
            {product.isNew && <Badge tone="gold">New</Badge>}
          </div>

          <div className="mb-6 flex items-baseline gap-3">
            <span className="text-2xl font-bold">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-zinc-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mb-6 text-zinc-600 dark:text-zinc-400">
            {product.description}
          </p>

          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold">Color</p>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select color ${color}`}
                  onClick={() => setSelectedColor(color)}
                  style={{ backgroundColor: color }}
                  className={cn(
                    'h-8 w-8 rounded-full border-2 transition-transform',
                    selectedColor === color
                      ? 'scale-110 border-purple-500'
                      : 'border-transparent',
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full bg-zinc-100 px-3 py-2 dark:bg-zinc-800">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((prev) => prev + 1)}
              >
                +
              </button>
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1"
            >
              {product.inStock ? 'Add to Cart' : 'Sold Out'}
            </Button>

            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => toggleWishlist(product)}
              className={cn(
                'glass flex h-11 w-11 items-center justify-center rounded-full',
                isWishlisted(product.id) && 'text-rose-500',
              )}
            >
              <FiHeart />
            </button>
          </div>

          <div className="glass rounded-2xl p-5">
            <p className="mb-3 text-sm font-semibold">Specifications</p>
            <dl className="space-y-2 text-sm">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <dt className="text-zinc-500">{key}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}