import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CatalogContent from '@/app/catalog/components/CatalogContent';
import AppLogo from '@/components/ui/AppLogo';
import { enterpriseWhatsApp } from '@/lib/site';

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
  const initialCategory = typeof category === 'string' ? category : 'all';
  const offers = filter === 'ofertas';
  const model =
    typeof promotion === 'string' && /^[a-z0-9-]{1,100}$/i.test(promotion)
      ? promotion.replaceAll('-', ' ')
      : null;
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <AppLogo variant="store" width={192} alt="SURNOVA Store" className="rounded-lg" />
          {model && (
            <p className="mt-6 rounded-xl bg-white p-4 text-sm text-primary">
              Aún no hay ficha para <strong className="uppercase">{model}</strong>.{' '}
              <a
                href={enterpriseWhatsApp(`Hola, quisiera consultar la promoción de ${model}.`)}
                className="font-bold underline"
              >
                Consultar promoción por WhatsApp
              </a>
            </p>
          )}
        </div>
        <CatalogContent
          key={JSON.stringify([initialCategory, offers, model])}
          initialCategory={initialCategory}
          offers={offers}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
