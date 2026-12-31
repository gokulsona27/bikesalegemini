import {ArrowRight, Heart} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {useStore} from '../context/StoreContext';
import {BIKES} from '../data/bikes';

export function WishlistPage() {
  const {wishlist} = useStore();
  const savedBikes = BIKES.filter((b) => wishlist.includes(b.id));

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-hairline pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Saved Wishlist
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          <span className="font-mono text-ink tabular-nums">{savedBikes.length}</span>{' '}
          {savedBikes.length === 1 ? 'item' : 'items'} saved in your browser
        </p>
      </div>

      {savedBikes.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-hairline bg-surface px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-studio text-ink-muted">
            <Heart className="h-6 w-6 stroke-[1.7]" />
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-ink">
            No saved bikes yet
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
            Tap the heart icon on any bicycle or accessory to shortlist your favorites here.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedBikes.map((bike) => (
            <ProductCard key={bike.id} bike={bike} />
          ))}
        </div>
      )}
    </div>
  );
}
