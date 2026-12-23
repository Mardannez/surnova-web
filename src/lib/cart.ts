import type { PaymentMethod } from './paymentMethods';

export type CartItem = {
  id: string;
  variant: string;
  product_name: string;
  variant_name: string;
  quantity: number;
  unit_price: string;
  line_total: string;
};

export type CartProductPreview = {
  slug?: string;
  image: string;
  sku: string;
  originalPrice?: number;
};

export function getCartPricing(cart: Cart | null, previews: Record<string, CartProductPreview>) {
  const lines = (cart?.items ?? []).map((item) => {
    const preview = previews[item.variant];
    const regularCents = Math.round((preview?.originalPrice ?? 0) * 100) * item.quantity;
    const savingsCents = Math.max(0, regularCents - Math.round(Number(item.line_total) * 100));
    return { item, preview, regularCents, savingsCents };
  });
  const savingsCents = lines.reduce((sum, line) => sum + line.savingsCents, 0);
  const regularSubtotalCents = Math.round(Number(cart?.subtotal ?? 0) * 100) + savingsCents;
  return { lines, savingsCents, regularSubtotalCents };
}

export type Cart = {
  id: string;
  items: CartItem[];
  subtotal: string;
  total: string;
  updated_at: string;
};

export type Credentials = { email: string; password: string };
export type CartAction =
  | { action: 'restore' | 'open' | 'clear' | 'logout' | 'review' | 'keep' | 'retry' }
  | { action: 'add'; variant: string; quantity: number }
  | { action: 'update'; id: string; quantity: number }
  | { action: 'remove'; id: string }
  | { action: 'replace'; accountId: string; updated: string; guestId: string }
  | {
      action: 'checkout';
      key: string;
      paymentMethod: PaymentMethod;
      address: {
        address_type: 'SHIPPING';
        full_name: string;
        phone: string;
        address_line_1: string;
        address_line_2: string;
        city: string;
        state: string;
        country: string;
      };
    }
  | { action: 'login'; credentials: Credentials }
  | {
      action: 'register';
      credentials: Credentials & { first_name: string; last_name: string; phone: string };
    };

export type CartState = {
  authenticated: boolean;
  cart: Cart | null;
  pending: boolean;
  guest?: Cart;
  orderNumber?: string;
  error?: string;
};

export function units(cart?: Cart | null) {
  return cart?.items.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
}

const lempiras = new Intl.NumberFormat('es-HN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export const money = (amount: string | number) => 'L ' + lempiras.format(Number(amount));

export function validQuantity(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= 100;
}
