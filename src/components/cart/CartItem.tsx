import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';
import type { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, selectedColor } = item;

  return (
    <div className="flex gap-4 border-b border-zinc-200 py-4 dark:border-zinc-800">
      <img
        src={product.image}
        alt={product.name}
        className="h-20 w-20 rounded-xl object-cover"
      />
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold">{product.name}</p>
            <p className="text-xs text-zinc-500">{product.brand}</p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${product.name} from cart`}
            onClick={() => removeFromCart(product.id, selectedColor)}
            className="text-zinc-400 hover:text-rose-500"
          >
            <FiTrash2 />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full bg-zinc-100 px-2 py-1 dark:bg-zinc-800">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(product.id, selectedColor, quantity - 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white dark:hover:bg-zinc-700"
            >
              <FiMinus className="text-xs" />
            </button>
            <span className="w-4 text-center text-sm">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(product.id, selectedColor, quantity + 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white dark:hover:bg-zinc-700"
            >
              <FiPlus className="text-xs" />
            </button>
          </div>
          <p className="font-semibold">
            {formatCurrency(product.price * quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}   