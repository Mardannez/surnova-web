import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CatalogContent from '@/app/catalog/components/CatalogContent';
import AppLogo from '@/components/ui/AppLogo';
import { getCategories, getProducts } from '@/lib/catalogApi';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Catálogo de Productos | SURNOVA Honduras',
  description:
    'Laptops, computadoras, gaming y más. Filtra por categoría, marca y precio. Envíos a todo Honduras.',
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category, filter, promotion } = await searchParams;
  if (typeof promotion === 'string' && /^[-\w]+$/.test(promotion))
    redirect('/product-detail?slug=' + encodeURIComponent(promotion));
  const selectedCategory = typeof category === 'string' && category ? category : undefined;
  const offers = filter === 'ofertas';
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(selectedCategory),
  ]);
  return (
    <>
      <Header categories={categories} />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <AppLogo variant="store" width={192} alt="SURNOVA Store" className="rounded-lg" />
          {categories.error && (
            <p role="alert" className="mt-4 text-red-800">
              {categories.error}
            </p>
          )}
        </div>
        <CatalogContent
          key={JSON.stringify([selectedCategory, offers])}
          selectedCategory={selectedCategory}
          categories={categories.items}
          products={products.items}
          error={products.error}
          offers={offers}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
