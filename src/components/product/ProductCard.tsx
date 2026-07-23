import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiStar } from 'react-icons/fi';
import { Badge } from '@/components/ui/Badge';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (event: React.MouseEvent): void => {
    event.preventDefault();
    addToCart(product, product.colors[0] ?? 'default');
    showToast(`${product.name} added to cart`, 'success');
  };

  const handleToggleWishlist = (event: React.MouseEvent): void => {
    event.preventDefault();
    toggleWishlist(product);
    showToast(
      wishlisted ? `${product.name} removed from wishlist` : `${product.name} added to wishlist`,
      'info',
    );
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <Link
        to={`/product/${product.id}`}
        className="glass group flex h-full flex-col rounded-2xl p-4"
      >
        <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-2 top-2 flex flex-col gap-1">
            {product.isNew && <Badge tone="gold">New</Badge>}
            {product.originalPrice && <Badge tone="red">Sale</Badge>}
            {!product.inStock && <Badge tone="neutral">Sold out</Badge>}
          </div>
          <button
            type="button"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={handleToggleWishlist}
            className={cn(
              'absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur transition-colors dark:bg-zinc-900/80',
              wishlisted ? 'text-rose-500' : 'text-zinc-600 dark:text-zinc-300',
            )}
          >
            <FiHeart className={wishlisted ? 'fill-current' : ''} />
          </button>
        </div>

        <p className="text-xs uppercase tracking-wide text-zinc-500">
          {product.brand}
        </p>
        <h3 className="mb-1 font-semibold">{product.name}</h3>

        <div className="mb-3 flex items-center gap-1 text-xs text-zinc-500">
          <FiStar className="text-gold-400" />
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            aria-label="Add to cart"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-hero-gradient text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiShoppingBag className="text-sm" />
          </button>
        </div>
      </Link>
    </motion.div>
  );
}