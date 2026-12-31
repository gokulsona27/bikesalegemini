import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {BIKES, MAX_CATALOG_PRICE, PROMO_CODES} from '../data/bikes';
import type {
  Bike,
  BikeCategory,
  CartItem,
  FilterState,
  FrameSize,
  OrderCustomer,
  OrderReceipt,
  PromoInfo,
  SortOption,
} from '../types/bike';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  TAX_RATE,
  generateOrderNumber,
} from '../utils/format';

const STORAGE_KEYS = {
  cart: 'bikesale_cart_v1',
  wishlist: 'bikesale_wishlist_v1',
  filters: 'bikesale_filters_v1',
  promo: 'bikesale_promo_v1',
  compare: 'bikesale_compare_v1',
  lastOrder: 'bikesale_last_order_v1',
};

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  categories: [],
  brands: [],
  sizes: [],
  priceMin: 0,
  priceMax: MAX_CATALOG_PRICE,
  minRating: 0,
  inStockOnly: false,
  sortBy: 'featured',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  appliedPromo: PromoInfo | null;
  wishlist: string[];
  compareIds: string[];
  filters: FilterState;
  isCartOpen: boolean;
  isCompareOpen: boolean;
  lastOrder: OrderReceipt | null;
  toast: ToastMessage | null;
  addToCart: (bike: Bike, options: {color: string; colorHex: string; size: FrameSize; quantity?: number}) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (rawCode: string) => {ok: boolean; message: string};
  removePromoCode: () => void;
  toggleWishlist: (bikeId: string) => void;
  isInWishlist: (bikeId: string) => boolean;
  toggleCompare: (bikeId: string) => void;
  isInCompare: (bikeId: string) => boolean;
  clearCompare: () => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  toggleCategoryFilter: (category: BikeCategory) => void;
  toggleBrandFilter: (brand: string) => void;
  toggleSizeFilter: (size: FrameSize) => void;
  setSearch: (search: string) => void;
  setSortBy: (sortBy: SortOption) => void;
  resetFilters: () => void;
  setCartOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  placeOrder: (customer: OrderCustomer, shippingOverride: number) => OrderReceipt;
  showToast: (text: string) => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.compare, []),
  );
  const [filters, setFilters] = useState<FilterState>(() => {
    const stored = readStorage<Partial<FilterState>>(STORAGE_KEYS.filters, {});
    return {...DEFAULT_FILTERS, ...stored};
  });
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.promo, null),
  );
  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(() =>
    readStorage<OrderReceipt | null>(STORAGE_KEYS.lastOrder, null),
  );
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCompareOpen, setCompareOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.filters, JSON.stringify(filters));
    } catch {
      // ignore
    }
  }, [filters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {
      // ignore
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lastOrder, JSON.stringify(lastOrder));
    } catch {
      // ignore
    }
  }, [lastOrder]);

  const showToast = useCallback((text: string) => {
    setToast({id: Date.now(), text});
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const appliedPromo = useMemo<PromoInfo | null>(() => {
    if (!promoCode) return null;
    const info = PROMO_CODES[promoCode.toUpperCase()];
    if (!info) return null;
    if (info.minSubtotal && subtotal < info.minSubtotal) return null;
    return info;
  }, [promoCode, subtotal]);

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal <= 0) return 0;
    if (appliedPromo.type === 'percent') {
      return Math.round(subtotal * (appliedPromo.value / 100) * 100) / 100;
    }
    return Math.min(subtotal, appliedPromo.value);
  }, [appliedPromo, subtotal]);

  const taxableSubtotal = Math.max(0, subtotal - discount);

  const shipping = useMemo(() => {
    if (cart.length === 0) return 0;
    return taxableSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  }, [cart.length, taxableSubtotal]);

  const tax = useMemo(() => Math.round(taxableSubtotal * TAX_RATE * 100) / 100, [taxableSubtotal]);
  const total = useMemo(() => Math.max(0, taxableSubtotal + shipping + tax), [taxableSubtotal, shipping, tax]);

  const addToCart = useCallback(
    (
      bike: Bike,
      options: {color: string; colorHex: string; size: FrameSize; quantity?: number},
    ) => {
      if (bike.stockCount <= 0) {
        showToast(`${bike.name} is currently out of stock.`);
        return;
      }
      const qty = Math.max(1, options.quantity ?? 1);
      const key = `${bike.id}__${options.color}__${options.size}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? {...item, quantity: Math.min(bike.stockCount, item.quantity + qty)}
              : item,
          );
        }
        return [
          ...prev,
          {
            key,
            bikeId: bike.id,
            name: bike.name,
            brand: bike.brand,
            category: bike.category,
            slug: bike.slug,
            image: bike.image,
            imagePosition: bike.imagePosition,
            accessoryKind: bike.accessoryKind,
            price: bike.price,
            color: options.color,
            colorHex: options.colorHex,
            size: options.size,
            quantity: Math.min(bike.stockCount, qty),
            maxStock: bike.stockCount,
          },
        ];
      });
      setCartOpen(true);
      showToast(`Added ${bike.name} (${options.size}) to cart`);
    },
    [showToast],
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) return prev.filter((item) => item.key !== key);
      return prev.map((item) =>
        item.key === key ? {...item, quantity: Math.min(item.maxStock, quantity)} : item,
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => {
        const item = prev.find((entry) => entry.key === key);
        if (item) showToast(`Removed ${item.name} from cart`);
        return prev.filter((entry) => entry.key !== key);
      });
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string): {ok: boolean; message: string} => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) return {ok: false, message: 'Enter a promo code.'};
      const promo = PROMO_CODES[normalized];
      if (!promo) {
        return {ok: false, message: 'Invalid code. Try BIKE10 or TRAIL50.'};
      }
      if (promo.minSubtotal && subtotal < promo.minSubtotal) {
        return {
          ok: false,
          message: `${promo.code} requires an order subtotal of $${promo.minSubtotal}+.`,
        };
      }
      setPromoCode(promo.code);
      showToast(`Promo ${promo.code} applied`);
      return {ok: true, message: `${promo.code} applied — ${promo.label}.`};
    },
    [subtotal, showToast],
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    showToast('Promo code removed');
  }, [showToast]);

  const toggleWishlist = useCallback(
    (bikeId: string) => {
      const bike = BIKES.find((b) => b.id === bikeId);
      setWishlist((prev) => {
        const exists = prev.includes(bikeId);
        if (bike) {
          showToast(exists ? `Removed ${bike.name} from wishlist` : `Saved ${bike.name} to wishlist`);
        }
        return exists ? prev.filter((id) => id !== bikeId) : [...prev, bikeId];
      });
    },
    [showToast],
  );

  const isInWishlist = useCallback((bikeId: string) => wishlist.includes(bikeId), [wishlist]);

  const toggleCompare = useCallback(
    (bikeId: string) => {
      const bike = BIKES.find((b) => b.id === bikeId);
      setCompareIds((prev) => {
        if (prev.includes(bikeId)) {
          return prev.filter((id) => id !== bikeId);
        }
        if (prev.length >= 3) {
          showToast('Compare up to 3 bikes at a time.');
          return prev;
        }
        if (bike) showToast(`Added ${bike.name} to compare`);
        return [...prev, bikeId];
      });
    },
    [showToast],
  );

  const isInCompare = useCallback((bikeId: string) => compareIds.includes(bikeId), [compareIds]);
  const clearCompare = useCallback(() => setCompareIds([]), []);

  const toggleCategoryFilter = useCallback((category: BikeCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  }, []);

  const toggleBrandFilter = useCallback((brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  }, []);

  const toggleSizeFilter = useCallback((size: FrameSize) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({...prev, search}));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilters((prev) => ({...prev, sortBy}));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const placeOrder = useCallback(
    (customer: OrderCustomer, shippingOverride: number): OrderReceipt => {
      const orderTaxable = Math.max(0, subtotal - discount);
      const orderTax = Math.round(orderTaxable * TAX_RATE * 100) / 100;
      const receipt: OrderReceipt = {
        orderNumber: generateOrderNumber(),
        placedAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        customer,
        items: [...cart],
        subtotal,
        discount,
        promoCode: appliedPromo?.code ?? null,
        shipping: shippingOverride,
        tax: orderTax,
        total: Math.max(0, orderTaxable + shippingOverride + orderTax),
      };
      setLastOrder(receipt);
      setCart([]);
      setPromoCode(null);
      return receipt;
    },
    [appliedPromo, cart, discount, subtotal],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      appliedPromo,
      wishlist,
      compareIds,
      filters,
      isCartOpen,
      isCompareOpen,
      lastOrder,
      toast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
      toggleWishlist,
      isInWishlist,
      toggleCompare,
      isInCompare,
      clearCompare,
      setFilters,
      toggleCategoryFilter,
      toggleBrandFilter,
      toggleSizeFilter,
      setSearch,
      setSortBy,
      resetFilters,
      setCartOpen,
      setCompareOpen,
      placeOrder,
      showToast,
      dismissToast,
    }),
    [
      addToCart,
      appliedPromo,
      applyPromoCode,
      cart,
      cartCount,
      clearCart,
      clearCompare,
      compareIds,
      discount,
      dismissToast,
      filters,
      isCartOpen,
      isCompareOpen,
      isInCompare,
      isInWishlist,
      lastOrder,
      placeOrder,
      removeFromCart,
      removePromoCode,
      resetFilters,
      setSearch,
      setSortBy,
      shipping,
      showToast,
      subtotal,
      tax,
      toast,
      toggleBrandFilter,
      toggleCategoryFilter,
      toggleCompare,
      toggleSizeFilter,
      toggleWishlist,
      total,
      updateCartQuantity,
      wishlist,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
