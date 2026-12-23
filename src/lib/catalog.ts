export type Category = { name: string; slug: string; image?: string | null };
export type CatalogList<T> = { items: T[]; error?: string };

export type Availability = 'Disponible' | 'Bajo pedido' | 'Agotado';

export interface CatalogVariant {
  variantId?: string;
  sku: string;
  model: string;
  availability: Availability;
  price: number;
  originalPrice?: number;
  discount?: number;
  specs: Record<string, string>;
}

export function preferredVariant(variants: CatalogVariant[]) {
  return (
    variants.find((variant) => variant.availability === 'Disponible') ??
    variants.find((variant) => variant.availability === 'Bajo pedido') ??
    variants[0]
  );
}

export interface CatalogProduct extends CatalogVariant {
  id: string;
  slug?: string;
  name: string;
  brand: string;
  category: string;
  categoryName?: string;
  variants: CatalogVariant[];
  images: string[];
  featured?: boolean;
  offer?: boolean;
  warranty?: string;
  rating?: number;
  reviews?: number;
  description: string;
}

export function categoryHref(slug?: string) {
  return slug ? '/catalog?category=' + encodeURIComponent(slug) : '/catalog';
}

export function productHref({ slug, sku }: CatalogProduct) {
  return slug
    ? '/product-detail?slug=' + encodeURIComponent(slug)
    : '/product-detail?sku=' + encodeURIComponent(sku);
}

export const formatPrice = (price: number) => 'L ' + price.toLocaleString('es-HN');
