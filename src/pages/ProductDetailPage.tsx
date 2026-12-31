import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {ProductVisual} from '../components/ProductVisual';
import {useStore} from '../context/StoreContext';
import {BIKES} from '../data/bikes';
import {formatPrice} from '../utils/format';

const GALLERY_VIEWS = [
  {label: 'Profile', position: '50% 56%', scale: ''},
  {label: 'Drivetrain', position: '45% 78%', scale: 'scale-[1.45]'},
  {label: 'Cockpit', position: '76% 36%', scale: 'scale-[1.45]'},
  {label: 'Frame Detail', position: '48% 48%', scale: 'scale-[1.35]'},
];

export function ProductDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const {addToCart, isInWishlist, toggleWishlist, isInCompare, toggleCompare} = useStore();

  const bike = useMemo(() => BIKES.find((b) => b.slug === slug), [slug]);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (bike) {
      setSelectedColorIdx(0);
      setSelectedSize(bike.sizes.includes('M') ? 'M' : bike.sizes[0]);
      setActiveViewIdx(0);
      setQuantity(1);
    }
  }, [bike]);

  if (!bike) {
    return (
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-ink">Model not found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          The bicycle you are looking for may have moved or sold out.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  const activeColor = bike.colors[selectedColorIdx] ?? bike.colors[0];
  const activeView = GALLERY_VIEWS[activeViewIdx] ?? GALLERY_VIEWS[0];
  const wishlisted = isInWishlist(bike.id);
  const compared = isInCompare(bike.id);
  const outOfStock = bike.stockCount <= 0;

  const relatedBikes = BIKES.filter((b) => b.id !== bike.id)
    .sort((a, b) => Number(b.category === bike.category) - Number(a.category === bike.category))
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(bike, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: (selectedSize || bike.sizes[0]) as (typeof bike.sizes)[number],
      quantity,
    });
  };

  const specRows: {label: string; value: string}[] = [
    {label: 'Frame Material', value: bike.specs.frameMaterial},
    {label: 'Gears', value: bike.specs.gears},
    {label: 'Brakes', value: bike.specs.brakes},
    {label: 'Wheel Size', value: bike.specs.wheelSize},
    {label: 'Weight', value: bike.specs.weight},
    ...(bike.specs.suspension ? [{label: 'Suspension', value: bike.specs.suspension}] : []),
    ...(bike.specs.fork ? [{label: 'Fork', value: bike.specs.fork}] : []),
    ...(bike.specs.motor ? [{label: 'Motor', value: bike.specs.motor}] : []),
    ...(bike.specs.batteryRange ? [{label: 'Battery Range', value: bike.specs.batteryRange}] : []),
    ...(bike.specs.warranty ? [{label: 'Warranty', value: bike.specs.warranty}] : []),
  ];

  const stockText = outOfStock
    ? 'Out of stock'
    : bike.stockCount <= 4
      ? `Low stock — ${bike.stockCount} remaining`
      : `In stock (${bike.stockCount} available) — ships in 24h`;

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to="/shop" className="hover:text-ink">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to={`/shop?category=${bike.category}`} className="hover:text-ink">
          {bike.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-ink">{bike.name}</span>
      </nav>

      {/* Contiguous PDP Two-Column Split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-hairline bg-studio">
            <ProductVisual
              src={bike.image}
              alt={`${bike.brand} ${bike.name} in ${activeColor.name}`}
              accessoryKind={bike.accessoryKind}
              colorHex={activeColor.hex}
              imageFilter={activeColor.imageFilter}
              imagePosition={activeViewIdx === 0 ? bike.imagePosition : activeView.position}
              imageScale={
                activeViewIdx === 0
                  ? bike.category === 'Mountain'
                    ? 'scale-[1.08]'
                    : ''
                  : activeView.scale
              }
            />
          </div>

          {!bike.accessoryKind && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {GALLERY_VIEWS.map((view, idx) => (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setActiveViewIdx(idx)}
                  className={`group overflow-hidden rounded-md border text-left transition-colors cursor-pointer ${
                    activeViewIdx === idx
                      ? 'border-ink ring-1 ring-ink'
                      : 'border-hairline hover:border-ink-muted'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-studio">
                    <ProductVisual
                      src={bike.image}
                      alt={`${bike.name} ${view.label}`}
                      imageFilter={activeColor.imageFilter}
                      imagePosition={idx === 0 ? bike.imagePosition : view.position}
                      imageScale={idx === 0 ? (bike.category === 'Mountain' ? 'scale-[1.08]' : '') : view.scale}
                    />
                  </div>
                  <p className="bg-surface px-2 py-1 text-center text-[11px] font-medium text-ink-muted">
                    {view.label}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-ink-muted">
            {bike.brand} <span aria-hidden="true">·</span> {bike.category}
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {bike.name}
          </h1>

          {/* Rating & Stock */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-1 tabular-nums">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              <span className="font-semibold text-ink">{bike.rating.toFixed(1)}</span>
              <span className="text-ink-muted">({bike.reviewCount} reviews)</span>
            </div>
            <span className="text-hairline" aria-hidden="true">
              |
            </span>
            <span
              className={`font-medium ${
                outOfStock
                  ? 'text-red-700'
                  : bike.stockCount <= 4
                    ? 'text-amber-700'
                    : 'text-emerald-700'
              }`}
            >
              {stockText}
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="font-mono text-2xl font-medium text-ink sm:text-3xl">
              {formatPrice(bike.price)}
            </span>
            {bike.compareAtPrice && (
              <>
                <span className="font-mono text-base text-ink-muted line-through">
                  {formatPrice(bike.compareAtPrice)}
                </span>
                <span className="text-xs font-semibold text-accent">
                  Save {formatPrice(bike.compareAtPrice - bike.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{bike.description}</p>

          {/* Color Selector */}
          <div className="mt-6 border-t border-hairline pt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink">Color</span>
              <span className="text-ink-muted">{activeColor.name}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {bike.colors.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`Select color ${color.name}`}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 p-0.5 transition-all ${
                    selectedColorIdx === idx ? 'border-ink' : 'border-transparent hover:border-hairline'
                  }`}
                >
                  <span
                    className="h-full w-full rounded-full border border-black/15"
                    style={{backgroundColor: color.hex}}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink">Frame Size</span>
              <span className="font-mono text-xs text-ink-muted">Selected: {selectedSize}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {bike.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[54px] cursor-pointer rounded-md border px-4 py-2.5 font-mono text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? 'border-ink bg-ink text-white'
                      : 'border-hairline bg-surface text-ink hover:border-ink'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + CTAs */}
          <div className="mt-7 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 items-center rounded-md border border-hairline bg-surface">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={outOfStock}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 cursor-pointer items-center justify-center text-ink hover:bg-studio disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, bike.stockCount), q + 1))}
                  disabled={outOfStock || quantity >= bike.stockCount}
                  aria-label="Increase quantity"
                  className="flex h-full w-11 cursor-pointer items-center justify-center text-ink hover:bg-studio disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAdd}
                className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-studio disabled:text-ink-muted"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => toggleWishlist(bike.id)}
                className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors ${
                  wishlisted
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-hairline bg-surface text-ink hover:border-ink'
                }`}
              >
                <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
                <span>{wishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(bike.id)}
                className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors ${
                  compared
                    ? 'border-ink bg-ink text-white'
                    : 'border-hairline bg-surface text-ink hover:border-ink'
                }`}
              >
                <Scale className="h-4 w-4" />
                <span>{compared ? 'In Compare' : 'Compare Model'}</span>
              </button>
            </div>
          </div>

          {/* Highlights */}
          <ul className="mt-7 space-y-2.5 border-t border-hairline pt-6 text-sm text-ink">
            {bike.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Compact Trust Info */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-hairline pt-6 text-center text-xs text-ink-muted">
            <div className="flex flex-col items-center gap-1.5">
              <Truck className="h-4 w-4 text-ink" />
              <span>Free Shipping $250+</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-ink" />
              <span>2-Year Warranty</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <RotateCcw className="h-4 w-4 text-ink" />
              <span>30-Day Trial</span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <section className="mt-16 border-t border-hairline pt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
          Technical Specifications
        </h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-hairline">
              {specRows.map((row) => (
                <tr key={row.label} className="hover:bg-canvas/70">
                  <th className="w-1/3 px-5 py-3.5 text-xs font-semibold text-ink-muted sm:w-64 sm:text-sm">
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 font-medium text-ink tabular-nums">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Bikes */}
      <section className="mt-16 border-t border-hairline pt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Related Bikes
          </h2>
          <Link to="/shop" className="text-sm font-semibold text-ink hover:text-accent">
            View All
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedBikes.map((related) => (
            <ProductCard key={related.id} bike={related} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 flex items-center justify-between gap-4 border-t border-hairline bg-surface/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="truncate font-display text-sm font-semibold text-ink">{bike.name}</p>
          <p className="font-mono text-sm font-medium text-ink tabular-nums">
            {formatPrice(bike.price)}
          </p>
        </div>
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAdd}
          className="h-11 shrink-0 cursor-pointer rounded-md bg-accent px-5 text-sm font-semibold text-white whitespace-nowrap hover:bg-accent-hover disabled:bg-studio disabled:text-ink-muted"
        >
          {outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
