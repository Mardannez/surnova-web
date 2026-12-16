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

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const promotions = await getMainPromotions();

  return (
    <>
      <Header />
      <main>
        <HeroSection slides={promotions} />
        <CategoriesSection />
        <FeaturedProductsSection />
        <OffersSection />
        <GamingSection />
        <BusinessSection />
        <EcosystemSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
