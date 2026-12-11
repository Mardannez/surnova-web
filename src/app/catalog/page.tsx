import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CatalogContent from '@/app/catalog/components/CatalogContent';
import AppLogo from '@/components/ui/AppLogo';

export const metadata = {
  title: 'Catálogo de Productos | SURNOVA Honduras',
  description: 'Laptops, computadoras, gaming y más. Filtra por categoría, marca y precio. Envíos a todo Honduras.',
};

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <AppLogo variant="store" width={192} alt="SURNOVA Store" className="rounded-lg" />
        </div>
        <CatalogContent />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
