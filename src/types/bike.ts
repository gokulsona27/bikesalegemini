export type BikeCategory =
  | 'Mountain'
  | 'Road'
  | 'Electric'
  | 'Hybrid'
  | 'Kids'
  | 'Accessories';

export type FrameSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '20"' | '24"' | 'One Size';

export type AccessoryKind = 'helmet' | 'light' | 'lock';

export interface BikeColor {
  name: string;
  hex: string;
  imageFilter?: string;
}

export interface BikeSpecs {
  frameMaterial: string;
  gears: string;
  brakes: string;
  wheelSize: string;
  weight: string;
  suspension?: string;
  motor?: string;
  batteryRange?: string;
  fork?: string;
  warranty?: string;
}

export interface Bike {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: BikeCategory;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  stockCount: number;
  image: string;
  imagePosition?: string;
  imageScale?: string;
  accessoryKind?: AccessoryKind;
  shortDescription: string;
  description: string;
  highlights: string[];
  colors: BikeColor[];
  sizes: FrameSize[];
  specs: BikeSpecs;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  badge?: string;
}

export interface CartItem {
  key: string;
  bikeId: string;
  name: string;
  brand: string;
  category: BikeCategory;
  slug: string;
  image: string;
  imagePosition?: string;
  accessoryKind?: AccessoryKind;
  price: number;
  color: string;
  colorHex: string;
  size: FrameSize;
  quantity: number;
  maxStock: number;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

export interface FilterState {
  search: string;
  categories: BikeCategory[];
  brands: string[];
  sizes: FrameSize[];
  priceMin: number;
  priceMax: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: SortOption;
}

export interface PromoInfo {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
  minSubtotal?: number;
}

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  deliveryMethod: 'standard' | 'express' | 'assembled';
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  tax: number;
  total: number;
}
