import {useEffect, useMemo, useState} from 'react';
import {RotateCcw, Search, SlidersHorizontal, Star, X} from 'lucide-react';
import {useSearchParams} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {useStore} from '../context/StoreContext';
import {ALL_BRANDS, ALL_SIZES, BIKES, CATEGORIES, MAX_CATALOG_PRICE} from '../data/bikes';
import type {BikeCategory, SortOption} from '../types/bike';
import {formatPrice} from '../utils/format';

const RATING_OPTIONS = [
  {label: 'Any rating', value: 0},
  {label: '4.5+ stars', value: 4.5},
  {label: '4.0+ stars', value: 4.0},
  {label: '3.5+ stars', value: 3.5},
];

const SORT_OPTIONS: {label: string; value: SortOption}[] = [
  {label: 'Featured', value: 'featured'},
  {label: 'Price: Low to High', value: 'price-asc'},
  {label: 'Price: High to Low', value: 'price-desc'},
  {label: 'Top Rated', value: 'rating-desc'},
];

export function CatalogPage() {
  const {
    filters,
    setFilters,
    toggleCategoryFilter,
    toggleBrandFilter,
    toggleSizeFilter,
    setSearch,
    setSortBy,
    resetFilters,
  } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync URL ?category= param into filters on arrival
  useEffect(() => {
    const paramCat = searchParams.get('category') as BikeCategory | null;
    if (paramCat && CATEGORIES.some((c) => c.name === paramCat)) {
      setFilters((prev) => ({
        ...prev,
        categories: [paramCat],
      }));
    }
  }, [searchParams, setFilters]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const filteredBikes = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const list = BIKES.filter((bike) => {
      if (filters.categories.length > 0 && !filters.categories.includes(bike.category)) {
        return false;
      }
      if (filters.brands.length > 0 && !filters.brands.includes(bike.brand)) {
        return false;
      }
      if (filters.sizes.length > 0 && !filters.sizes.some((sz) => bike.sizes.includes(sz))) {
        return false;
      }
      if (bike.price < filters.priceMin || bike.price > filters.priceMax) {
        return false;
      }
      if (bike.rating < filters.minRating) {
        return false;
      }
      if (filters.inStockOnly && bike.stockCount <= 0) {
        return false;
      }
      if (query) {
        const haystack =
          `${bike.name} ${bike.brand} ${bike.category} ${bike.shortDescription} ${bike.description} ${bike.specs.frameMaterial}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    switch (filters.sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating-desc':
        return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      default:
        return [...list].sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
    }
  }, [filters]);

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    (filters.priceMax < MAX_CATALOG_PRICE ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  const handleResetAll = () => {
    resetFilters();
    setSearchParams({});
  };

  const renderFilterControls = () => (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="font-display text-sm font-semibold text-ink">Category</h3>
        <div className="mt-3 space-y-2">
          {CATEGORIES.map((category) => {
            const checked = filters.categories.includes(category.name);
            const count = BIKES.filter((b) => b.category === category.name).length;
            return (
              <label
                key={category.name}
                className="flex cursor-pointer items-center justify-between gap-2 text-sm text-ink-muted hover:text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      toggleCategoryFilter(category.name);
                      if (searchParams.has('category')) setSearchParams({});
                    }}
                    className="h-4 w-4 rounded border-hairline accent-accent"
                  />
                  <span className={checked ? 'font-medium text-ink' : ''}>{category.name}</span>
                </span>
                <span className="font-mono text-xs text-ink-muted tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-hairline pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold text-ink">Max Price</h3>
          <span className="font-mono text-xs font-medium text-ink tabular-nums">
            {formatPrice(filters.priceMax)}
          </span>
        </div>
        <input
          type="range"
          min={100}
          max={MAX_CATALOG_PRICE}
          step={100}
          value={filters.priceMax}
          onChange={(e) =>
            setFilters((prev) => ({...prev, priceMax: Number(e.target.value)}))
          }
          aria-label="Maximum price filter"
          className="mt-3 w-full cursor-pointer accent-accent"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-ink-muted tabular-nums">
          <span>$100</span>
          <span>$2,500</span>
          <span>$5,000</span>
        </div>
      </div>

      {/* Brand */}
      <div className="border-t border-hairline pt-6">
        <h3 className="font-display text-sm font-semibold text-ink">Brand</h3>
        <div className="mt-3 space-y-2">
          {ALL_BRANDS.map((brand) => {
            const checked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-muted hover:text-ink"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrandFilter(brand)}
                  className="h-4 w-4 rounded border-hairline accent-accent"
                />
                <span className={checked ? 'font-medium text-ink' : ''}>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Frame Size */}
      <div className="border-t border-hairline pt-6">
        <h3 className="font-display text-sm font-semibold text-ink">Frame Size</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSizeFilter(size)}
                className={`min-w-[44px] cursor-pointer rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-ink bg-ink text-white'
                    : 'border-hairline bg-surface text-ink hover:border-ink'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Customer Rating */}
      <div className="border-t border-hairline pt-6">
        <h3 className="font-display text-sm font-semibold text-ink">Customer Rating</h3>
        <div className="mt-3 space-y-2">
          {RATING_OPTIONS.map((opt) => {
            const active = filters.minRating === opt.value;
            return (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-muted hover:text-ink"
              >
                <input
                  type="radio"
                  name="ratingFilter"
                  checked={active}
                  onChange={() => setFilters((prev) => ({...prev, minRating: opt.value}))}
                  className="h-4 w-4 accent-accent"
                />
                <span className={`inline-flex items-center gap-1 ${active ? 'font-medium text-ink' : ''}`}>
                  {opt.value > 0 && <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />}
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="border-t border-hairline pt-6">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => setFilters((prev) => ({...prev, inStockOnly: e.target.checked}))}
            className="h-4 w-4 rounded border-hairline accent-accent"
          />
          <span>In stock only</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <div className="border-b border-hairline pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {filters.categories.length === 1
            ? filters.categories[0] === 'Accessories'
              ? 'Cycling Accessories'
              : `${filters.categories[0]} Bikes`
            : 'Shop All Bikes & Gear'}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Showing <span className="font-mono font-medium text-ink tabular-nums">{filteredBikes.length}</span>{' '}
          of <span className="font-mono tabular-nums">{BIKES.length}</span> models
        </p>

        {/* Search + Sort + Mobile Filter Button */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by model, brand, frame material..."
              aria-label="Filter catalog by keyword"
              className="h-11 w-full rounded-md border border-hairline bg-surface pl-9 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-surface px-4 text-sm font-medium text-ink lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <label className="flex items-center gap-2 text-sm text-ink-muted">
              <span className="hidden whitespace-nowrap sm:inline">Sort by</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-11 cursor-pointer rounded-md border border-hairline bg-surface px-3 text-sm font-medium text-ink focus:border-ink focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Active filter bar */}
        {activeFilterCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {filters.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  toggleCategoryFilter(cat);
                  if (searchParams.has('category')) setSearchParams({});
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>{cat}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            {filters.brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrandFilter(brand)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>{brand}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            {filters.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSizeFilter(size)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>Size {size}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            {filters.priceMax < MAX_CATALOG_PRICE && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({...prev, priceMax: MAX_CATALOG_PRICE}))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>Up to {formatPrice(filters.priceMax)}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.minRating > 0 && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({...prev, minRating: 0}))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>{filters.minRating}+ stars</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.inStockOnly && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({...prev, inStockOnly: false}))}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-studio px-2.5 py-1 text-xs font-medium text-ink hover:bg-hairline"
              >
                <span>In stock only</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={handleResetAll}
              className="ml-1 cursor-pointer text-xs font-semibold text-accent underline underline-offset-2 hover:text-accent-hover"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Main Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[248px_1fr]">
        {/* Desktop Sidebar */}
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-24">{renderFilterControls()}</div>
        </aside>

        {/* Product Grid */}
        <div>
          {filteredBikes.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-hairline bg-surface px-6 py-20 text-center">
              <h2 className="font-display text-lg font-semibold text-ink">
                No bikes match your current filters
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-ink-muted">
                Try widening your price range, clearing a category filter, or searching for another brand.
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredBikes.map((bike) => (
                <ProductCard key={bike.id} bike={bike} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-[2px]"
          />
          <div className="relative flex h-full w-full max-w-xs flex-col bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <h2 className="font-display text-base font-semibold text-ink">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-ink-muted hover:bg-studio hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="clean-scroll flex-1 overflow-y-auto px-5 py-5">
              {renderFilterControls()}
            </div>
            <div className="border-t border-hairline p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="h-11 w-full cursor-pointer rounded-md bg-ink text-sm font-semibold text-white hover:bg-accent"
              >
                Show {filteredBikes.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
