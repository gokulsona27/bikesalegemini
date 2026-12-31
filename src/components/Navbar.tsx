import {useEffect, useRef, useState} from 'react';
import {Heart, Menu, Search, ShoppingBag, X} from 'lucide-react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import type {BikeCategory} from '../types/bike';

const NAV_LINKS: {label: string; to: string; category?: BikeCategory}[] = [
  {label: 'Shop', to: '/shop'},
  {label: 'Mountain', to: '/shop?category=Mountain', category: 'Mountain'},
  {label: 'Road', to: '/shop?category=Road', category: 'Road'},
  {label: 'Electric', to: '/shop?category=Electric', category: 'Electric'},
  {label: 'Hybrid', to: '/shop?category=Hybrid', category: 'Hybrid'},
  {label: 'Accessories', to: '/shop?category=Accessories', category: 'Accessories'},
];

export function Navbar() {
  const {cartCount, wishlist, filters, setSearch, setFilters, setCartOpen} = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const handleCategoryClick = (category?: BikeCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: category ? [category] : [],
    }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate('/shop');
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-hairline bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          Bike<span className="text-accent">Sale</span>
        </Link>

        {/* Zone 2: Single-line Category Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.category
                ? location.pathname === '/shop' && location.search === `?category=${item.category}`
                : location.pathname === '/shop' && !location.search;
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => handleCategoryClick(item.category)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-ink ${
                  isActive ? 'text-ink' : 'text-ink-muted'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist, Cart */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
          {/* Desktop expandable / compact search */}
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="relative hidden items-center sm:flex">
              <Search className="pointer-events-none absolute left-2.5 h-4 w-4 text-ink-muted" />
              <input
                ref={inputRef}
                type="search"
                value={filters.search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  if (location.pathname !== '/shop' && e.target.value.trim().length > 0) {
                    navigate('/shop');
                  }
                }}
                placeholder="Search bikes..."
                aria-label="Search bicycles"
                className="h-9 w-52 rounded-md border border-hairline bg-canvas pl-8 pr-8 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none lg:w-64"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="absolute right-1.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search bikes"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink transition-colors hover:bg-studio"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>
          )}

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-studio"
          >
            <Heart className="h-[19px] w-[19px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 font-mono text-[10px] font-medium text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative flex h-10 cursor-pointer items-center gap-2 rounded-md bg-ink px-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-accent"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-sm bg-white/15 px-1 font-mono text-xs tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink transition-colors hover:bg-studio md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-b border-hairline bg-surface px-4 pb-5 pt-3 shadow-lg md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bikes, brands, specs..."
              aria-label="Search bicycles"
              className="h-11 w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </form>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => handleCategoryClick(item.category)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink transition-colors hover:bg-studio"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/wishlist"
              className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium text-ink transition-colors hover:bg-studio"
            >
              <span>Wishlist</span>
              <span className="font-mono text-xs text-ink-muted tabular-nums">{wishlist.length}</span>
            </Link>
            <Link
              to="/cart"
              className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium text-ink transition-colors hover:bg-studio"
            >
              <span>View Cart</span>
              <span className="font-mono text-xs text-ink-muted tabular-nums">{cartCount}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
