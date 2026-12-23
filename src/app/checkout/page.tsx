import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CheckoutContent from '@/app/checkout/components/CheckoutContent';
import { getCartProductPreviews } from '@/lib/catalogApi';

export const metadata = {
  title: 'Finalizar Compra | SURNOVA Honduras',
  description: 'Completa tu pedido en SURNOVA. Envíos a todo Honduras.',
};

export const dynamic = 'force-dynamic';

async function CheckoutWithPrices() {
  return <CheckoutContent previews={await getCartProductPreviews()} />;
}

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <Suspense
          fallback={
            <div className="p-8 text-center" role="status">
              Cargando carrito…
            </div>
          }
        >
          <CheckoutWithPrices />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
