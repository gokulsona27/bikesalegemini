export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function generateOrderNumber(): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `BS-${random}`;
}

export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_COST = 24;
export const EXPRESS_SHIPPING_COST = 59;
export const ASSEMBLED_SHIPPING_COST = 129;
export const TAX_RATE = 0.08;
