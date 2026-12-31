import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import type {BikeCategory} from '../types/bike';

const SHOP_CATEGORIES: BikeCategory[] = [
  'Mountain',
  'Road',
  'Electric',
  'Hybrid',
  'Kids',
  'Accessories',
];

export function Footer() {
  const {setFilters, showToast} = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to BikeSale updates');
  };

  return (
    <footer className="mt-auto border-t border-hairline bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="md:col-span-5">
            <Link to="/" className="font-display text-2xl font-bold tracking-tight text-white">
              Bike<span className="text-[#E65C39]">Sale</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-300">
              Precision-engineered bicycles delivered directly to your door, backed by a 2-year
              warranty and 30-day home trial.
            </p>

            <div className="mt-6 max-w-sm">
              <p className="text-sm font-semibold text-white">Join the BikeSale Dispatch</p>
              <p className="mt-1 text-xs text-neutral-400">
                New frame drops, seasonal offers, and use code{' '}
                <span className="font-mono text-neutral-200">BIKE10</span> for 10% off your first
                order.
              </p>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-200">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>You’re subscribed. Watch your inbox for upcoming launches.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3" noValidate>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-label="Email address for newsletter"
                      className="h-10 flex-1 rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-neutral-400 focus:border-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-md bg-accent px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-accent-hover"
                    >
                      <span>Join</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
                </form>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-display text-sm font-semibold text-white">Shop Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {SHOP_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${category}`}
                    onClick={() => setFilters((prev) => ({...prev, categories: [category]}))}
                    className="transition-colors hover:text-white"
                  >
                    {category === 'Accessories' ? 'Accessories' : `${category} Bikes`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account / Info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Customer Care</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  Browse All Models
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-white">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-white">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-white">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BikeSale. All rights reserved.</p>
          <p>Free shipping on orders over $250 · 2-year warranty · 30-day returns</p>
        </div>
      </div>
    </footer>
  );
}
