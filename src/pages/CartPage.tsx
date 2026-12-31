import {useState} from 'react';
import {ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ProductVisual} from '../components/ProductVisual';
import {useStore} from '../context/StoreContext';
import {FREE_SHIPPING_THRESHOLD, formatPrice} from '../utils/format';

export function CartPage() {
  const {
    cart,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    appliedPromo,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ok: boolean; message: string} | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-lg border border-hairline bg-surface px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-studio text-ink-muted">
            <ShoppingBag className="h-6 w-6 stroke-[1.7]" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">Your cart is empty</h1>
          <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
            Browse our lineup of mountain, road, electric, hybrid, and kids bicycles to build your order.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <span>Shop Bikes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Shopping Cart
      </h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Orders over {formatPrice(FREE_SHIPPING_THRESHOLD)} qualify for free standard shipping.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Items */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-8">
          <ul className="divide-y divide-hairline">
            {cart.map((item) => (
              <li key={item.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <Link
                  to={`/bike/${item.slug}`}
                  className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-md bg-studio sm:h-24 sm:w-32"
                >
                  <ProductVisual
                    src={item.image}
                    alt={item.name}
                    accessoryKind={item.accessoryKind}
                    colorHex={item.colorHex}
                    imagePosition={item.imagePosition}
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-xs text-ink-muted">
                    {item.brand} <span aria-hidden="true">·</span> {item.category}
                  </p>
                  <Link
                    to={`/bike/${item.slug}`}
                    className="font-display text-base font-semibold text-ink hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-ink-muted">
                    Color: {item.color} <span aria-hidden="true">·</span> Size: {item.size}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <div className="flex items-center rounded-md border border-hairline">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center text-ink hover:bg-studio"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center font-mono text-sm tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                      disabled={item.quantity >= item.maxStock}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center text-ink hover:bg-studio disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="w-24 text-right font-mono text-sm font-semibold text-ink tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="cursor-pointer p-1 text-ink-muted hover:text-accent"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary */}
        <aside className="rounded-lg border border-hairline bg-surface p-6 lg:col-span-4 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold text-ink">Order Summary</h2>

          <form onSubmit={handlePromoSubmit} className="mt-4">
            <label htmlFor="cart-promo" className="block text-xs font-medium text-ink-muted">
              Promo Code (try <span className="font-mono text-ink">BIKE10</span> or{' '}
              <span className="font-mono text-ink">TRAIL50</span>)
            </label>
            <div className="mt-1.5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  id="cart-promo"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="BIKE10"
                  className="h-10 w-full rounded-md border border-hairline bg-canvas pl-8 pr-3 font-mono text-xs uppercase text-ink placeholder:normal-case placeholder:font-sans placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 cursor-pointer rounded-md border border-ink bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                Apply
              </button>
            </div>
            {appliedPromo && (
              <div className="mt-2 flex items-center justify-between text-xs text-emerald-700">
                <span>
                  <strong className="font-mono">{appliedPromo.code}</strong> applied ({appliedPromo.label})
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="cursor-pointer font-medium text-ink-muted underline hover:text-ink"
                >
                  Remove
                </button>
              </div>
            )}
            {!appliedPromo && promoFeedback && !promoFeedback.ok && (
              <p className="mt-1.5 text-xs text-red-600">{promoFeedback.message}</p>
            )}
          </form>

          <dl className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-sm">
            <div className="flex justify-between text-ink-muted">
              <dt>Subtotal</dt>
              <dd className="font-mono tabular-nums text-ink">{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Promo Discount</dt>
                <dd className="font-mono tabular-nums">-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-ink-muted">
              <dt>Shipping</dt>
              <dd className="font-mono tabular-nums text-ink">
                {shipping === 0 ? 'Free' : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-ink-muted">
              <dt>Estimated Tax (8%)</dt>
              <dd className="font-mono tabular-nums text-ink">{formatPrice(tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-ink">
              <dt>Total</dt>
              <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link
            to="/checkout"
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            to="/shop"
            className="mt-3 block text-center text-xs font-medium text-ink-muted underline underline-offset-2 hover:text-ink"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
