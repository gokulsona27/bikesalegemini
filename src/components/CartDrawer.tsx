import {useEffect, useState} from 'react';
import {ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {FREE_SHIPPING_THRESHOLD, formatPrice} from '../utils/format';
import {ProductVisual} from './ProductVisual';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    appliedPromo,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ok: boolean; message: string} | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, setCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
  const progressPct = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-[2px]"
      />

      {/* Drawer */}
      <div className="relative flex h-full w-full max-w-md flex-col border-l border-hairline bg-surface shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-semibold text-ink">Shopping Cart</h2>
            <span className="font-mono text-sm text-ink-muted tabular-nums">({cartCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-studio hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {cart.length > 0 && (
          <div className="border-b border-hairline bg-canvas px-5 py-3">
            <p className="text-xs font-medium text-ink">
              {remainingForFreeShipping === 0
                ? 'You unlocked free standard shipping.'
                : `Add ${formatPrice(remainingForFreeShipping)} more for free shipping.`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-hairline">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{width: `${progressPct}%`}}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="clean-scroll flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-studio text-ink-muted">
                <ShoppingBag className="h-6 w-6 stroke-[1.7]" />
              </div>
              <p className="mt-4 font-display text-base font-semibold text-ink">Your cart is empty</p>
              <p className="mt-1 max-w-[240px] text-sm text-ink-muted">
                Explore our mountain, road, electric, and hybrid lineup to get rolling.
              </p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                <span>Browse Bikes</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <Link
                    to={`/bike/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-studio"
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      accessoryKind={item.accessoryKind}
                      colorHex={item.colorHex}
                      imagePosition={item.imagePosition}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/bike/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="truncate font-display text-sm font-semibold text-ink hover:text-accent"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cursor-pointer p-0.5 text-ink-muted transition-colors hover:text-accent"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-xs text-ink-muted">
                      {item.color} <span aria-hidden="true">·</span> Size {item.size}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-md border border-hairline">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-studio"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-studio disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-medium text-ink tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-hairline bg-canvas px-5 py-4">
            {/* Promo Code */}
            <form onSubmit={handlePromoSubmit} className="mb-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. BIKE10)"
                    aria-label="Promo code"
                    className="h-9 w-full rounded-md border border-hairline bg-surface pl-8 pr-3 font-mono text-xs uppercase text-ink placeholder:normal-case placeholder:font-sans placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-9 cursor-pointer rounded-md border border-ink bg-surface px-3.5 text-xs font-semibold text-ink whitespace-nowrap transition-colors hover:bg-ink hover:text-white"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <div className="mt-2 flex items-center justify-between text-xs text-emerald-700">
                  <span>
                    Applied <strong className="font-mono">{appliedPromo.code}</strong> ({appliedPromo.label})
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

            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums text-ink">{formatPrice(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Discount</dt>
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
              <div className="flex justify-between border-t border-hairline pt-2.5 text-base font-semibold text-ink">
                <dt>Total</dt>
                <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="flex h-11 items-center justify-center rounded-md border border-hairline bg-surface text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="flex h-11 items-center justify-center gap-1.5 rounded-md bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
