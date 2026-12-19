import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from '@/app/components/HeroSection';
import CategoriesSection from '@/app/components/CategoriesSection';
import FeaturedProductsSection from '@/app/components/FeaturedProductsSection';
import OffersSection from '@/app/components/OffersSection';
import GamingSection from '@/app/components/GamingSection';
import BusinessSection from '@/app/components/BusinessSection';
import EcosystemSection from '@/app/components/EcosystemSection';
import { getMainPromotions } from '@/lib/mainPromotions';
import { getCategories, getProducts } from '@/lib/catalogApi';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [promotions, categories, products] = await Promise.all([
    getMainPromotions(),
    getCategories(),
    getProducts(),
  ]);
  const tiles = categories.items.map((category) => ({
    ...category,
    image:
      category.image ||
      products.items.find(
        (p) => p.category === category.slug && p.images[0] !== '/assets/images/no_image.png'
      )?.images[0],
  }));
  const featured = products.items.filter((p) => p.featured).slice(0, 8);
  const offers = products.items.filter((p) => p.offer).slice(0, 4);
  const gaming = products.items.filter((p) => p.category === 'gaming').slice(0, 4);

  return (
    <>
      <Header categories={categories} />
      <main>
        <HeroSection slides={promotions} />
        <CategoriesSection categories={tiles} error={categories.error} />
        {products.error && (
          <p role="alert" className="mx-auto max-w-7xl p-4 text-red-800">
            {products.error}
          </p>
        )}
        {featured.length > 0 && <FeaturedProductsSection products={featured} />}
        {offers.length > 0 && <OffersSection products={offers} />}
        {gaming.length > 0 && <GamingSection products={gaming} />}
        <BusinessSection />
        <EcosystemSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
