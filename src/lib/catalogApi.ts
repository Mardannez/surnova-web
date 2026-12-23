import { apiFetch, apiUrl } from './api';
import {
  preferredVariant,
  type Availability,
  type CatalogList,
  type CatalogProduct,
  type CatalogVariant,
  type Category,
} from './catalog';

type ApiProduct = {
  id: string;
  name: string;
  slug: string;
  category: Category;
  brand: { name: string } | null;
  description: string;
  short_description: string;
  price: string | number;
  featured: boolean;
  variants: {
    id: string;
    availability: Availability;
    sku: string;
    name: string;
    price: string;
    compare_at_price: string | null;
    attributes: Record<string, unknown>;
  }[];
  images: { image: string; is_primary: boolean; sort_order: number }[];
};

class ApiError extends Error {}

async function getJson(url: URL) {
  const response = await apiFetch(url);
  if (!response.ok) throw new ApiError('HTTP ' + response.status);
  return response.json();
}

function errorMessage(resource: string, error: unknown) {
  console.error('Error de la API de SURNOVA al cargar ' + resource, error);
  const detail = error instanceof ApiError ? ' (' + error.message + ')' : '';
  return 'Error al cargar ' + resource + ' desde la API' + detail + '. Intenta recargar la página.';
}

async function list<T, U>(
  resource: string,
  path: string,
  map: (item: T) => U,
  category?: string
): Promise<CatalogList<U>> {
  try {
    const endpoint = apiUrl(path);
    const visited = new Set<string>();
    const items: U[] = [];
    let url = endpoint;
    while (true) {
      if (category) url.searchParams.set('category', category);
      if (visited.has(url.href)) throw new ApiError('paginación repetida');
      visited.add(url.href);
      const page = await getJson(url);
      if (!Array.isArray(page?.results)) throw new ApiError('respuesta sin results');
      items.push(...page.results.map(map));
      if (!page.next) return { items };
      const next = new URL(page.next, url);
      if (next.origin !== endpoint.origin || next.pathname !== endpoint.pathname) {
        throw new ApiError('enlace de paginación inválido');
      }
      url = next;
    }
  } catch (error) {
    return { items: [], error: errorMessage(resource, error) };
  }
}

function imageUrl(path: string) {
  const url = new URL(path, apiUrl(''));
  if (!['http:', 'https:'].includes(url.protocol)) throw new ApiError('imagen inválida');
  return url.href;
}

export function getCategories() {
  return list('las categorías', 'categories/', ({ name, slug, image }: Category) => {
    if (!name || !slug) throw new ApiError('categoría incompleta');
    return { name, slug, image: image ? imageUrl(image) : null };
  });
}

function toVariant(
  variant: ApiProduct['variants'][number] | undefined,
  fallbackPrice: ApiProduct['price']
): CatalogVariant {
  const amount = variant?.price ?? fallbackPrice;
  const price = Number(amount);
  if (amount == null || !Number.isFinite(price)) throw new ApiError('precio inválido');
  const compare = Number(variant?.compare_at_price);
  const specs = Object.fromEntries(
    Object.entries(variant?.attributes ?? {}).map(([key, value]) => [
      key.replaceAll('_', ' '),
      String(value),
    ])
  );
  const availability = variant?.availability;
  return {
    variantId: variant?.id,
    sku: variant?.sku ?? '',
    model: variant?.name ?? '',
    availability:
      availability === 'Disponible' || availability === 'Bajo pedido' ? availability : 'Agotado',
    price,
    originalPrice: compare > price ? compare : undefined,
    discount: compare > price ? Math.round(((compare - price) / compare) * 100) : undefined,
    specs,
  };
}

function toProduct(item: ApiProduct): CatalogProduct {
  if (!item.slug || !item.name || !item.category?.slug) throw new ApiError('producto incompleto');
  const variants = (item.variants ?? []).map((variant) => toVariant(variant, item.price));
  const selected = preferredVariant(variants) ?? toVariant(undefined, item.price);
  const images = [...(item.images ?? [])]
    .sort((a, b) => Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order)
    .map(({ image }) => imageUrl(image));
  return {
    ...selected,
    variants,
    id: item.id,
    name: item.name,
    slug: item.slug,
    category: item.category.slug,
    categoryName: item.category.name,
    brand: item.brand?.name ?? '',
    offer: selected.originalPrice !== undefined,
    featured: item.featured,
    images: images.length ? images : ['/assets/images/no_image.png'],
    description: item.short_description || item.description,
  };
}

export function getProducts(category?: string) {
  return list('los productos', 'products/', toProduct, category);
}

export async function getCartProductPreviews() {
  const { items } = await getProducts();
  return Object.fromEntries(
    items.flatMap((product) =>
      product.variants
        .filter((variant) => variant.variantId)
        .map((variant) => [
          variant.variantId,
          {
            slug: product.slug,
            sku: variant.sku,
            image: product.images[0],
            originalPrice: variant.originalPrice,
          },
        ])
    )
  );
}

export async function getProduct(slug: string) {
  if (!/^[-\w]+$/.test(slug)) return {};
  try {
    const product = toProduct(await getJson(apiUrl('products/' + encodeURIComponent(slug) + '/')));
    return { product };
  } catch (error) {
    if (error instanceof ApiError && error.message === 'HTTP 404') return {};
    return { error: errorMessage('el producto', error) };
  }
}
