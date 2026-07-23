import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { CartItem } from '@/components/cart/CartItem';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';

export function CartDrawer() {
  const { items, isCartOpen, setCartOpen, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/40"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="glass fixed right-0 top-0 z-[95] flex h-full w-full max-w-sm flex-col p-6"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Cart</h2>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
              >
                <FiX />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <p className="mt-8 text-center text-sm text-zinc-500">
                  Your cart is empty.
                </p>
              ) : (
                items.map((item) => (
                  <CartItem
                    key={`${item.product.id}-${item.selectedColor}`}
                    item={item}
                  />
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <div className="mb-4 flex items-center justify-between font-semibold">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block rounded-full bg-hero-gradient py-3 text-center text-sm font-semibold text-white shadow-glow"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}