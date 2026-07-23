import { Link } from 'react-router-dom';
import { CartItem } from '@/components/cart/CartItem';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';

export default function Cart() {
  const { items, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-luxe py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
        <Link to="/shop" className="font-semibold text-purple-500 hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxe grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your Cart</h1>
          <button
            type="button"
            onClick={clearCart}
            className="text-sm text-zinc-500 hover:text-rose-500"
          >
            Clear cart
          </button>
        </div>
        <div className="glass rounded-2xl p-5">
          {items.map((item) => (
            <CartItem key={`${item.product.id}-${item.selectedColor}`} item={item} />
          ))}
        </div>
      </div>

      <div className="glass h-fit rounded-2xl p-6">
        <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-zinc-500">Subtotal</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>
        <div className="mb-4 flex justify-between text-sm">
          <span className="text-zinc-500">Shipping</span>
          <span>Free</span>
        </div>
        <div className="mb-6 flex justify-between border-t border-zinc-200 pt-4 font-semibold dark:border-zinc-800">
          <span>Total</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>
        <Link to="/checkout" className="block">
          <Button className="w-full">Proceed to Checkout</Button>
        </Link>
      </div>
    </div>
  );
}