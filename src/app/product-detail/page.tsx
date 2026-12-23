import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ProductDetailContent from '@/app/product-detail/components/ProductDetailContent';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS, getProductBySku } from '@/lib/mockData';
import type { CatalogProduct } from '@/lib/catalog';
import { getProduct, getProducts } from '@/lib/catalogApi';

export const metadata = {
  title: 'Detalle de Producto | SURNOVA Honduras',
  description:
    'Especificaciones, precio y disponibilidad. Compra tecnología de calidad en SURNOVA Honduras.',
};

async function RelatedProducts({
  categorySlug,
  productId,
}: {
  categorySlug: string;
  productId: string;
}) {
  const { items, error } = await getProducts(categorySlug);
  if (error) return null;

  const related = items
    .filter((item) => item.id !== productId && item.category === categorySlug)
    .slice(0, 3);
  if (!related.length) return null;

  return (
    <section aria-labelledby="related-products">
      <h2 id="related-products" className="text-xl font-bold text-foreground mb-6">
        Productos relacionados
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

function legacyProduct(sku: string | string[] | undefined): CatalogProduct | undefined {
  const item =
    sku === undefined ? PRODUCTS[0] : typeof sku === 'string' ? getProductBySku(sku) : undefined;
  return item && { ...item, variants: [], availability: 'Agotado' };
}

export default async function ProductDetailPage({
  searchParams,
}: {
  searchParams: Promise<{ sku?: string | string[]; slug?: string | string[] }>;
}) {
  const { sku, slug } = await searchParams;
  const { product, error } =
    slug !== undefined
      ? await getProduct(typeof slug === 'string' ? slug : '')
      : { product: legacyProduct(sku), error: undefined };
  if (!product && !error) notFound();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {product ? (
          <ProductDetailContent
            key={JSON.stringify([product.id, sku])}
            product={product}
            initialSku={typeof sku === 'string' ? sku : undefined}
          >
            <Suspense fallback={null}>
              <RelatedProducts categorySlug={product.category} productId={product.id} />
            </Suspense>
          </ProductDetailContent>
        ) : (
          <p className="mx-auto max-w-7xl p-8 text-red-800" role="alert">
            {error}
          </p>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
