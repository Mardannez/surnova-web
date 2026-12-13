import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ProductDetailContent from '@/app/product-detail/components/ProductDetailContent';
import { PRODUCTS, getProductBySku } from '@/lib/mockData';

export const metadata = {
  title: 'Detalle de Producto | SURNOVA Honduras',
  description:
    'Especificaciones, precio y disponibilidad. Compra tecnología de calidad en SURNOVA Honduras.',
};

export default async function ProductDetailPage({
  searchParams,
}: {
  searchParams: Promise<{ sku?: string | string[] }>;
}) {
  const { sku } = await searchParams;
  const product =
    sku === undefined ? PRODUCTS[0] : typeof sku === 'string' ? getProductBySku(sku) : undefined;
  if (!product) notFound();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <ProductDetailContent key={product.id} product={product} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
