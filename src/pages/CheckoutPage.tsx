import {useState} from 'react';
import {ArrowRight, CheckCircle2, Lock, ShoppingBag, Tag} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ProductVisual} from '../components/ProductVisual';
import {useStore} from '../context/StoreContext';
import type {OrderCustomer, OrderReceipt} from '../types/bike';
import {
  ASSEMBLED_SHIPPING_COST,
  EXPRESS_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  TAX_RATE,
  formatPrice,
} from '../utils/format';

interface FormErrors {
  [key: string]: string;
}

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    placeOrder,
    lastOrder,
  } = useStore();

  const [customer, setCustomer] = useState<OrderCustomer>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    deliveryMethod: 'standard',
  });
  const [cardName, setCardName] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ok: boolean; message: string} | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedReceipt, setSubmittedReceipt] = useState<OrderReceipt | null>(null);

  const taxableSubtotal = Math.max(0, subtotal - discount);
  const standardFee = taxableSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;

  const shippingCost =
    customer.deliveryMethod === 'express'
      ? EXPRESS_SHIPPING_COST
      : customer.deliveryMethod === 'assembled'
        ? ASSEMBLED_SHIPPING_COST
        : standardFee;

  const taxAmount = Math.round(taxableSubtotal * TAX_RATE * 100) / 100;
  const orderTotal = Math.max(0, taxableSubtotal + shippingCost + taxAmount);

  const activeReceipt = submittedReceipt ?? (cart.length === 0 ? lastOrder : null);

  if (submittedReceipt || (cart.length === 0 && activeReceipt)) {
    const receipt = activeReceipt!;
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-7 w-7 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide">Order Confirmed</p>
              <h1 className="font-display text-2xl font-bold text-ink">
                Thank you, {receipt.customer.fullName}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-ink-muted">
            Your simulated order{' '}
            <strong className="font-mono text-ink">{receipt.orderNumber}</strong> was placed on{' '}
            {receipt.placedAt}. A receipt summary is shown below.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-md bg-canvas p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-ink-muted">Shipping Address</p>
              <p className="mt-1 font-medium text-ink">{receipt.customer.fullName}</p>
              <p className="text-ink-muted">{receipt.customer.address}</p>
              <p className="text-ink-muted">
                {receipt.customer.city}, {receipt.customer.state} {receipt.customer.postalCode}
              </p>
              <p className="text-ink-muted">{receipt.customer.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-muted">Delivery Method</p>
              <p className="mt-1 font-medium capitalize text-ink">
                {receipt.customer.deliveryMethod === 'assembled'
                  ? 'White-Glove Ready-to-Ride Delivery'
                  : receipt.customer.deliveryMethod === 'express'
                    ? 'Express Air (2–3 business days)'
                    : 'Standard Ground (5–7 business days)'}
              </p>
              <p className="mt-2 text-xs text-ink-muted">Demo checkout — no real charge was made.</p>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-hairline border-t border-b border-hairline">
            {receipt.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-ink">
                    {item.name} × {item.quantity}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.color} · Size {item.size}
                  </p>
                </div>
                <span className="font-mono font-medium text-ink tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-1.5 text-sm">
            <div className="flex justify-between text-ink-muted">
              <dt>Subtotal</dt>
              <dd className="font-mono tabular-nums text-ink">{formatPrice(receipt.subtotal)}</dd>
            </div>
            {receipt.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Promo ({receipt.promoCode})</dt>
                <dd className="font-mono tabular-nums">-{formatPrice(receipt.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-ink-muted">
              <dt>Shipping</dt>
              <dd className="font-mono tabular-nums text-ink">
                {receipt.shipping === 0 ? 'Free' : formatPrice(receipt.shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-ink-muted">
              <dt>Tax</dt>
              <dd className="font-mono tabular-nums text-ink">{formatPrice(receipt.tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-hairline pt-2.5 text-base font-semibold text-ink">
              <dt>Total Paid (Mock)</dt>
              <dd className="font-mono tabular-nums">{formatPrice(receipt.total)}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex h-11 items-center rounded-md border border-hairline bg-surface px-5 text-sm font-semibold text-ink hover:border-ink"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-studio text-ink-muted">
          <ShoppingBag className="h-6 w-6 stroke-[1.7]" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Nothing to check out yet</h1>
        <p className="mt-2 text-sm text-ink-muted">Add a bicycle or accessory to your cart first.</p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
        >
          <span>Browse Bikes</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (customer.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim()))
      next.email = 'Enter a valid email address.';
    if (customer.phone.trim().length < 7) next.phone = 'Enter a reachable phone number.';
    if (customer.address.trim().length < 5) next.address = 'Enter your street address.';
    if (customer.city.trim().length < 2) next.city = 'Enter your city.';
    if (customer.state.trim().length < 2) next.state = 'Enter state / region.';
    if (customer.postalCode.trim().length < 4) next.postalCode = 'Enter postal code.';
    if (cardName.trim().length < 2) next.cardName = 'Enter name on mock card.';
    if (!/^\d{4}$/.test(cardLast4.trim()))
      next.cardLast4 = 'Enter any 4 demo digits (e.g. 4242).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const receipt = placeOrder(customer, shippingCost);
    setSubmittedReceipt(receipt);
    window.scrollTo(0, 0);
  };

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-hairline pb-5">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Checkout</h1>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Simulated demo checkout — do not enter real payment credentials.</span>
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:col-span-7">
          {/* Contact & Shipping */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-semibold text-ink">Shipping Details</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-medium text-ink">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({...customer, fullName: e.target.value})}
                  placeholder="Alex Morgan"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-ink">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({...customer, email: e.target.value})}
                  placeholder="alex@example.com"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-ink">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({...customer, phone: e.target.value})}
                  placeholder="(555) 234-5678"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-medium text-ink">
                  Street Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={customer.address}
                  onChange={(e) => setCustomer({...customer, address: e.target.value})}
                  placeholder="742 Evergreen Terrace"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-ink">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  value={customer.city}
                  onChange={(e) => setCustomer({...customer, city: e.target.value})}
                  placeholder="Portland"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="state" className="block text-xs font-medium text-ink">
                    State
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={customer.state}
                    onChange={(e) => setCustomer({...customer, state: e.target.value})}
                    placeholder="OR"
                    className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {errors.state && <p className="mt-1 text-xs text-red-600">{errors.state}</p>}
                </div>
                <div>
                  <label htmlFor="postalCode" className="block text-xs font-medium text-ink">
                    Postal Code
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    value={customer.postalCode}
                    onChange={(e) => setCustomer({...customer, postalCode: e.target.value})}
                    placeholder="97205"
                    className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Delivery Method */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-semibold text-ink">Delivery Method</h2>
            <div className="mt-4 space-y-2.5">
              {[
                {
                  id: 'standard' as const,
                  title: 'Standard Ground Shipping',
                  desc: '5–7 business days · 85% pre-assembled box',
                  price: standardFee,
                },
                {
                  id: 'express' as const,
                  title: 'Express Air Shipping',
                  desc: '2–3 business days · priority tracking',
                  price: EXPRESS_SHIPPING_COST,
                },
                {
                  id: 'assembled' as const,
                  title: 'White-Glove Ready-to-Ride',
                  desc: 'Delivered tuned and assembled by a bike mechanic',
                  price: ASSEMBLED_SHIPPING_COST,
                },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-md border p-3.5 transition-colors ${
                    customer.deliveryMethod === method.id
                      ? 'border-ink bg-canvas'
                      : 'border-hairline hover:border-ink-muted'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={customer.deliveryMethod === method.id}
                      onChange={() => setCustomer({...customer, deliveryMethod: method.id})}
                      className="mt-0.5 h-4 w-4 accent-accent"
                    />
                    <div>
                      <p className="text-sm font-semibold text-ink">{method.title}</p>
                      <p className="text-xs text-ink-muted">{method.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-medium text-ink tabular-nums">
                    {method.price === 0 ? 'Free' : formatPrice(method.price)}
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Mock Payment */}
          <section className="rounded-lg border border-hairline bg-surface p-6">
            <h2 className="font-display text-lg font-semibold text-ink">Payment (Demo Only)</h2>
            <p className="mt-1 text-xs text-ink-muted">
              No card is charged. Enter any placeholder name and 4 digits to simulate order placement.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cardName" className="block text-xs font-medium text-ink">
                  Cardholder Name
                </label>
                <input
                  id="cardName"
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.cardName && <p className="mt-1 text-xs text-red-600">{errors.cardName}</p>}
              </div>
              <div>
                <label htmlFor="cardLast4" className="block text-xs font-medium text-ink">
                  Demo Reference (4 digits)
                </label>
                <input
                  id="cardLast4"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={cardLast4}
                  onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ''))}
                  placeholder="4242"
                  className="mt-1 h-11 w-full rounded-md border border-hairline bg-canvas px-3 font-mono text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errors.cardLast4 && (
                  <p className="mt-1 text-xs text-red-600">{errors.cardLast4}</p>
                )}
              </div>
            </div>
          </section>

          <button
            type="submit"
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>Place Mock Order · {formatPrice(orderTotal)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Order Summary */}
        <aside className="rounded-lg border border-hairline bg-surface p-6 lg:col-span-5 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold text-ink">Order Summary</h2>

          <ul className="mt-4 divide-y divide-hairline">
            {cart.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-3 first:pt-0">
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded bg-studio">
                  <ProductVisual
                    src={item.image}
                    alt={item.name}
                    accessoryKind={item.accessoryKind}
                    colorHex={item.colorHex}
                    imagePosition={item.imagePosition}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink-muted">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-mono text-sm font-medium text-ink tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <form onSubmit={handlePromo} className="mt-4 border-t border-hairline pt-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (BIKE10)"
                  aria-label="Promo code"
                  className="h-9 w-full rounded-md border border-hairline bg-canvas pl-8 pr-3 font-mono text-xs uppercase text-ink placeholder:normal-case placeholder:font-sans placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-md border border-ink px-3.5 text-xs font-semibold text-ink hover:bg-ink hover:text-white"
              >
                Apply
              </button>
            </div>
            {appliedPromo && (
              <div className="mt-2 flex items-center justify-between text-xs text-emerald-700">
                <span>
                  <strong className="font-mono">{appliedPromo.code}</strong> ({appliedPromo.label})
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="cursor-pointer font-medium text-ink-muted underline"
                >
                  Remove
                </button>
              </div>
            )}
            {!appliedPromo && promoFeedback && !promoFeedback.ok && (
              <p className="mt-1.5 text-xs text-red-600">{promoFeedback.message}</p>
            )}
          </form>

          <dl className="mt-5 space-y-2 border-t border-hairline pt-4 text-sm">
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
                {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
              </dd>
            </div>
            <div className="flex justify-between text-ink-muted">
              <dt>Estimated Tax (8%)</dt>
              <dd className="font-mono tabular-nums text-ink">{formatPrice(taxAmount)}</dd>
            </div>
            <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-ink">
              <dt>Total</dt>
              <dd className="font-mono tabular-nums">{formatPrice(orderTotal)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
