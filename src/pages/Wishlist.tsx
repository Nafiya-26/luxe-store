import { Link } from 'react-router-dom';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useWishlist } from '@/hooks/useWishlist';

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <div className="container-luxe py-12">
      <h1 className="mb-8 text-2xl font-bold sm:text-3xl">Your Wishlist</h1>
      {items.length === 0 ? (
        <div className="glass rounded-2xl py-20 text-center">
          <p className="mb-4 text-zinc-500">Your wishlist is empty.</p>
          <Link to="/shop" className="font-semibold text-purple-500 hover:underline">
            Browse products
          </Link>
        </div>
      ) : (
        <ProductGrid products={items} />
      )}
    </div>
  );
}