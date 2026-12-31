import {Heart, Scale, ShoppingBag, Star} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import type {Bike} from '../types/bike';
import {formatPrice} from '../utils/format';
import {ProductVisual} from './ProductVisual';

interface ProductCardProps {
  bike: Bike;
}

export function ProductCard({bike}: ProductCardProps) {
  const {addToCart, isInWishlist, toggleWishlist, isInCompare, toggleCompare} = useStore();
  const wishlisted = isInWishlist(bike.id);
  const compared = isInCompare(bike.id);
  const outOfStock = bike.stockCount <= 0;

  const statusTag = outOfStock ? 'Out of Stock' : bike.badge;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = bike.colors[0];
    const defaultSize = bike.sizes.includes('M') ? 'M' : bike.sizes[0];
    addToCart(bike, {
      color: defaultColor.name,
      colorHex: defaultColor.hex,
      size: defaultSize,
      quantity: 1,
    });
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(20,21,24,0.16)]">
      {/* Studio Media */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-studio">
        <Link to={`/bike/${bike.slug}`} className="block h-full w-full" aria-label={`View ${bike.name}`}>
          <ProductVisual
            src={bike.image}
            alt={`${bike.brand} ${bike.name}`}
            accessoryKind={bike.accessoryKind}
            colorHex={bike.colors[0]?.hex}
            imagePosition={bike.imagePosition}
            imageScale={bike.imageScale}
          />
        </Link>

        {/* Maximum 1 subtle corner label */}
        {statusTag && (
          <span
            className={`pointer-events-none absolute top-3 left-3 text-[11px] font-semibold tracking-wide ${
              outOfStock
                ? 'bg-ink/80 px-2 py-0.5 text-white'
                : 'bg-surface/90 px-2 py-0.5 text-ink backdrop-blur-xs'
            } rounded-sm`}
          >
            {statusTag}
          </span>
        )}

        {/* Quick Icon Controls */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(bike.id);
            }}
            aria-label={wishlisted ? `Remove ${bike.name} from wishlist` : `Add ${bike.name} to wishlist`}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors ${
              wishlisted
                ? 'border-accent bg-accent text-white'
                : 'border-hairline/80 bg-surface/95 text-ink hover:border-ink hover:bg-surface'
            }`}
          >
            <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(bike.id);
            }}
            aria-label={compared ? `Remove ${bike.name} from comparison` : `Compare ${bike.name}`}
            title={compared ? 'In comparison' : 'Compare'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors ${
              compared
                ? 'border-ink bg-ink text-white'
                : 'border-hairline/80 bg-surface/95 text-ink hover:border-ink hover:bg-surface'
            }`}
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="truncate font-medium">
            {bike.brand} <span aria-hidden="true">·</span> {bike.category}
          </span>
          <span className="flex shrink-0 items-center gap-1 tabular-nums text-ink">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
            <span className="font-medium">{bike.rating.toFixed(1)}</span>
          </span>
        </div>

        <Link
          to={`/bike/${bike.slug}`}
          className="mt-1.5 font-display text-base font-semibold text-ink transition-colors hover:text-accent"
        >
          {bike.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">
          {bike.shortDescription}
        </p>

        {/* Bottom Price & Action Row */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline/80 pt-3.5">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="font-mono text-[15px] font-medium text-ink">
              {formatPrice(bike.price)}
            </span>
            {bike.compareAtPrice && (
              <span className="font-mono text-xs text-ink-muted line-through">
                {formatPrice(bike.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleQuickAdd}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              outOfStock
                ? 'cursor-not-allowed bg-studio text-ink-muted'
                : 'cursor-pointer bg-ink text-white hover:bg-accent'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{outOfStock ? 'Sold Out' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
