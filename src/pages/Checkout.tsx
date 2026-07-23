import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/useToast';
import { formatCurrency } from '@/utils/formatCurrency';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const generatedOrder = `LX-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(generatedOrder);
      setIsProcessing(false);
      clearCart();
      showToast('Order placed successfully!', 'success');
    }, 1200);
  };

  if (orderNumber) {
    return (
      <div className="container-luxe flex flex-col items-center py-24 text-center">
        <FiCheckCircle className="mb-4 text-6xl text-emerald-500" />
        <h1 className="mb-2 text-2xl font-bold">Thank you for your order!</h1>
        <p className="mb-6 text-zinc-500">
          Your order <span className="font-semibold">{orderNumber}</span> has
          been placed. This is a demo checkout — no real payment was made.
        </p>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-luxe py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Nothing to checkout</h1>
        <Link to="/shop" className="font-semibold text-purple-500 hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxe grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
      <form onSubmit={handleSubmit} className="glass space-y-5 rounded-2xl p-6">
        <h1 className="text-xl font-bold">Checkout</h1>

        <fieldset className="space-y-3">
          <legend className="mb-1 text-sm font-semibold">
            Shipping Information
          </legend>
          <input required placeholder="Full name" className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          <input required type="email" placeholder="Email address" className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          <input required placeholder="Shipping address" className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="City" className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
            <input required placeholder="ZIP code" className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="mb-1 text-sm font-semibold">Payment Details</legend>
          <input required placeholder="Card number" maxLength={19} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="MM/YY" className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
            <input required placeholder="CVV" maxLength={4} className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <p className="text-xs text-zinc-500">
            This is a demo checkout. No payment information is transmitted or stored.
          </p>
        </fieldset>

        <Button type="submit" disabled={isProcessing} className="w-full">
          {isProcessing ? 'Processing...' : `Pay ${formatCurrency(totalPrice)}`}
        </Button>
      </form>

      <div className="glass h-fit rounded-2xl p-6">
        <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
        <ul className="mb-4 space-y-3">
          {items.map((item) => (
            <li key={`${item.product.id}-${item.selectedColor}`} className="flex justify-between text-sm">
              <span className="text-zinc-500">
                {item.product.name} &times; {item.quantity}
              </span>
              <span>{formatCurrency(item.product.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-zinc-200 pt-4 font-semibold dark:border-zinc-800">
          <span>Total</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>
      </div>
    </div>
  );
}