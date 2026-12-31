import {ArrowRight, CreditCard, RotateCcw, ShieldCheck, Truck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {ProductVisual} from '../components/ProductVisual';
import {useStore} from '../context/StoreContext';
import {BIKES, CATEGORIES, HERO_BANNER_IMAGE} from '../data/bikes';

const TRUST_BADGES = [
  {
    icon: Truck,
    title: 'Free Shipping',
    detail: 'Orders over $250 ship free nationwide.',
  },
  {
    icon: ShieldCheck,
    title: '2-Year Warranty',
    detail: 'Full coverage on frames and drivetrain parts.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Returns',
    detail: 'Test ride at home with hassle-free pickups.',
  },
  {
    icon: CreditCard,
    title: 'Easy Financing',
    detail: 'Split payments over 12 months at 0% APR.',
  },
];

export function HomePage() {
  const {setFilters} = useStore();

  const bestSellers = BIKES.filter((b) => b.isBestSeller).slice(0, 4);
  const newArrivals = BIKES.filter((b) => b.isNewArrival).slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-ink">
        <div className="relative min-h-[520px] w-full sm:min-h-[580px] lg:min-h-[640px]">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Carbon performance road bike overlooking an alpine mountain pass at sunrise"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[50%_58%]"
          />
          {/* Measured scrim for crisp WCAG AA text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20"
            aria-hidden="true"
          />

          <div className="relative mx-auto flex min-h-[520px] max-w-[1320px] flex-col justify-end px-4 pb-14 pt-24 sm:min-h-[580px] sm:justify-center sm:px-6 sm:pb-16 lg:min-h-[640px] lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-neutral-200 uppercase">
                2026 Collection · Direct to Rider
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-white">
                Built for every climb, commute, and trail.
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-200 sm:text-lg">
                Compare carbon racers, long-range e-bikes, and everyday hybrids engineered for lasting performance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  onClick={() => setFilters((prev) => ({...prev, categories: []}))}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-accent-hover"
                >
                  <span>Shop Bikes</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/shop?category=Electric"
                  onClick={() => setFilters((prev) => ({...prev, categories: ['Electric']}))}
                  className="inline-flex h-12 items-center rounded-md border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  Explore Electric
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Trust Strip */}
      <section aria-label="Store guarantees" className="border-b border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
          {TRUST_BADGES.map(({icon: Icon, title, detail}) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-studio text-ink">
                <Icon className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold text-ink">{title}</h2>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Find the right frame geometry and drivetrain for where you ride.
            </p>
          </div>
          <Link
            to="/shop"
            onClick={() => setFilters((prev) => ({...prev, categories: []}))}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            <span>All Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const count = BIKES.filter((b) => b.category === category.name).length;
            return (
              <Link
                key={category.name}
                to={`/shop?category=${category.name}`}
                onClick={() => setFilters((prev) => ({...prev, categories: [category.name]}))}
                className="group overflow-hidden rounded-lg border border-hairline bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(20,21,24,0.14)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-studio">
                  <ProductVisual
                    src={category.image}
                    alt={`${category.name} bicycles`}
                    accessoryKind={category.accessoryKind}
                    imagePosition={category.imagePosition}
                    imageScale={category.name === 'Mountain' ? 'scale-[1.08]' : ''}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-ink transition-colors group-hover:text-accent">
                      {category.name}
                    </h3>
                    <p className="truncate text-xs text-ink-muted">{category.tagline}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="border-t border-hairline bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Best Sellers
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Our highest-rated builds trusted by daily commuters and trail riders.
              </p>
            </div>
            <Link
              to="/shop"
              onClick={() => setFilters((prev) => ({...prev, categories: [], sortBy: 'rating-desc'}))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              <span>Shop Top Rated</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((bike) => (
              <ProductCard key={bike.id} bike={bike} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-t border-hairline bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                New Arrivals
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Latest frame updates, youth trail models, and urban e-bike releases.
              </p>
            </div>
            <Link
              to="/shop"
              onClick={() => setFilters((prev) => ({...prev, categories: [], sortBy: 'featured'}))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((bike) => (
              <ProductCard key={bike.id} bike={bike} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
