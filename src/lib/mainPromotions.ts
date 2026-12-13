interface PromotionResponse {
  id: string;
  name: string;
  caption: string;
  category: { name: string };
  brand: { name: string } | null;
  product_model: string;
  regular_price: string;
  promotional_price: string;
  discount_percentage: string;
  savings: string;
  image: string;
  image_alt: string;
  badge_text: string;
  primary_button_text: string;
  primary_button_url: string;
  secondary_button_text: string;
  secondary_button_url: string;
  shipping_text: string;
}

export interface MainPromotion {
  id: string;
  headline: string;
  subheadline: string;
  categoryLabel: string;
  brand?: string;
  productName: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
  savings: number;
  image: string;
  imageAlt: string;
  badge: string;
  ctaLabel: string;
  ctaHref?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  shipping: string;
}

function buttonHref(label: string, href: string) {
  if (!label || !href) return undefined;
  if (href.startsWith('/') && !href.startsWith('//') && !href.includes('\\')) return href;
  return /^https?:\/\//i.test(href) ? href : undefined;
}

export async function getMainPromotions(): Promise<MainPromotion[]> {
  const baseUrl =
    process.env.SURNOVA_API_URL?.trim() ||
    (process.env.NODE_ENV === 'development'
      ? 'http://127.0.0.1:8000/api/v1'
      : 'https://surnova-api.vercel.app/api/v1');

  try {
    const apiUrl = new URL(baseUrl);
    const basePath = apiUrl.pathname.replace(/\/+$/, '');
    apiUrl.pathname = basePath.endsWith('/api/v1') ? `${basePath}/` : `${basePath}/api/v1/`;
    const endpoint = new URL('main-promotions/', apiUrl);
    endpoint.searchParams.set('page_size', '100');
    const response = await fetch(endpoint, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { results } = (await response.json()) as { results: PromotionResponse[] };
    return results.map((banner) => ({
      id: banner.id,
      headline: banner.name,
      subheadline: banner.caption,
      categoryLabel: banner.category.name,
      brand: banner.brand?.name,
      productName: banner.product_model,
      originalPrice: Number(banner.regular_price),
      salePrice: Number(banner.promotional_price),
      discount: Number(banner.discount_percentage),
      savings: Number(banner.savings),
      image: new URL(banner.image, endpoint).href,
      imageAlt: banner.image_alt || banner.product_model,
      badge: banner.badge_text,
      ctaLabel: banner.primary_button_text,
      ctaHref: buttonHref(banner.primary_button_text, banner.primary_button_url),
      secondaryLabel: banner.secondary_button_text,
      secondaryHref: buttonHref(banner.secondary_button_text, banner.secondary_button_url),
      shipping: banner.shipping_text,
    }));
  } catch (error) {
    console.warn('No se pudieron cargar las promociones de SURNOVA:', error);
    return [];
  }
}
