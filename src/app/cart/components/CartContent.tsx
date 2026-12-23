'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import {
  type CartItem,
  type CartProductPreview,
  getCartPricing,
  money,
  units,
  validQuantity,
} from '@/lib/cart';
import { enterpriseWhatsApp } from '@/lib/site';

function Quantity({ item }: { item: CartItem }) {
  const { execute, busy } = useCart();
  const [value, setValue] = useState(String(item.quantity));
  function update(quantity: number) {
    setValue(String(item.quantity));
    if (validQuantity(quantity) && quantity !== item.quantity && !busy)
      void execute({ action: 'update', id: item.id, quantity });
  }
  return (
    <div className="flex items-center overflow-hidden rounded-lg border border-border">
      <button
        className="p-2 hover:bg-muted disabled:opacity-40"
        disabled={busy || item.quantity === 1}
        aria-label="Disminuir cantidad"
        onClick={() => update(item.quantity - 1)}
      >
        <Icon name="MinusIcon" size={16} />
      </button>
      <input
        className="w-12 border-x border-border py-1 text-center font-bold"
        aria-label={'Cantidad de ' + item.variant_name}
        inputMode="numeric"
        maxLength={3}
        value={value}
        disabled={busy}
        onChange={(e) => {
          if (/^\d{0,3}$/.test(e.target.value)) setValue(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
        onBlur={() => update(Number(value))}
      />
      <button
        className="p-2 hover:bg-muted disabled:opacity-40"
        disabled={busy || item.quantity === 100}
        aria-label="Aumentar cantidad"
        onClick={() => update(item.quantity + 1)}
      >
        <Icon name="PlusIcon" size={16} />
      </button>
    </div>
  );
}

export default function CartContent({
  previews,
}: {
  previews: Record<string, CartProductPreview>;
}) {
  const { cart, authenticated, busy, ready, pending, execute, error } = useCart();
  const count = units(cart);
  const { lines, savingsCents, regularSubtotalCents } = getCartPricing(cart, previews);
  const message =
    cart &&
    [
      'Hola SURNOVA, quiero consultar estos productos:',
      ...cart.items.map(
        (line) =>
          `${line.quantity} × ${line.product_name} · ${line.variant_name} — ${money(line.line_total)}`
      ),
      'Total: ' + money(cart.total),
    ].join('\n');
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/">Inicio</Link>
        <Icon name="ChevronRightIcon" size={14} />
        Carrito
      </nav>
      <h1 className="mb-6 text-2xl font-extrabold">
        Carrito de compras{' '}
        {cart && (
          <span className="text-base font-medium text-slate-600">
            ({count} {count === 1 ? 'artículo' : 'artículos'})
          </span>
        )}
      </h1>
      {pending && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-amber-50 p-4">
          <p className="text-sm">
            Hay un carrito de invitado pendiente. Estás viendo el de tu cuenta.
          </p>
          <button
            className="btn-dark"
            disabled={busy}
            onClick={() => execute({ action: 'review' })}
          >
            Revisar carritos
          </button>
        </div>
      )}
      {error && (
        <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-900" role="alert">
          {error}{' '}
          <button
            disabled={busy}
            className="font-bold underline"
            onClick={() => execute({ action: 'open' })}
          >
            Volver a cargar
          </button>
        </div>
      )}
      {!ready || (!cart && busy) ? (
        <p role="status">Cargando carrito…</p>
      ) : !cart && error ? null : !cart?.items.length ? (
        <div className="flex flex-col items-center gap-5 py-16 text-center">
          <Icon name="ShoppingCartIcon" size={48} className="text-slate-400" />
          <h2 className="text-2xl font-bold">Tu carrito está vacío</h2>
          <Link href="/catalog" className="btn-primary px-8">
            Explorar catálogo
          </Link>
          {!authenticated && (
            <Link className="font-semibold underline" href="/sign-up-login">
              Iniciar sesión para ver mi carrito
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <section aria-label="Artículos" className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            {lines.map(({ item, preview, regularCents, savingsCents }) => {
              return (
                <article
                  key={item.id}
                  className="flex gap-3 rounded-xl border border-border bg-white p-4 shadow-sm"
                >
                  <div className="size-16 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-24">
                    <AppImage
                      key={preview?.image}
                      src={preview?.image || '/assets/images/no_image.png'}
                      alt=""
                      fill
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="break-words font-bold">
                        {preview?.slug ? (
                          <Link
                            className="hover:underline"
                            href={
                              '/product-detail?slug=' +
                              encodeURIComponent(preview.slug) +
                              '&sku=' +
                              encodeURIComponent(preview.sku)
                            }
                          >
                            {item.product_name}
                          </Link>
                        ) : (
                          item.product_name
                        )}
                      </h2>
                      <button
                        className="shrink-0 rounded-lg p-1 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        disabled={busy}
                        aria-label={'Eliminar ' + item.product_name}
                        onClick={() => execute({ action: 'remove', id: item.id })}
                      >
                        <Icon name="TrashIcon" size={19} />
                      </button>
                    </div>
                    <p className="break-words text-slate-600">{item.variant_name}</p>
                    {preview && (
                      <p className="break-all font-mono text-xs text-slate-500">
                        SKU: {preview.sku}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <Quantity key={item.quantity} item={item} />
                      <div className="text-right">
                        {savingsCents > 0 && (
                          <p className="text-xs text-slate-600">
                            Precio normal <del>{money(regularCents / 100)}</del>
                          </p>
                        )}
                        <strong className={savingsCents > 0 ? 'text-green-800' : undefined}>
                          {savingsCents > 0 && (
                            <span className="sr-only">Precio con descuento </span>
                          )}
                          {money(item.line_total)}
                        </strong>
                        {item.quantity > 1 && (
                          <p className="text-xs text-slate-600">{money(item.unit_price)} c/u</p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            <div className="flex flex-wrap justify-between gap-4 text-sm font-semibold">
              <Link href="/catalog" className="flex items-center gap-2">
                <Icon name="ArrowLeftIcon" size={16} />
                Continuar comprando
              </Link>
              <button
                className="text-red-800"
                disabled={busy}
                onClick={() => {
                  if (window.confirm('¿Quitar todos los artículos de este carrito?'))
                    void execute({ action: 'clear' });
                }}
              >
                Vaciar carrito
              </button>
            </div>
          </section>
          <aside className="flex h-fit flex-col gap-5 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Resumen del pedido</h2>
            {savingsCents > 0 ? (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  Subtotal a precio normal
                  <del className="text-slate-600">{money(regularSubtotalCents / 100)}</del>
                </div>
                <div className="flex justify-between gap-3 font-semibold text-green-800">
                  Descuento <span>−{money(savingsCents / 100)}</span>
                </div>
              </div>
            ) : (
              <div className="flex justify-between text-sm">
                Subtotal <span>{money(cart.subtotal)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-border pt-4 text-lg font-bold">
              Total <span>{money(cart.total)}</span>
            </div>
            <p className="text-sm text-slate-600">
              Agregar productos no reserva existencias. Confirmaremos la disponibilidad al realizar
              el pedido.
            </p>
            {pending ? (
              <button
                className="btn-primary justify-center"
                disabled={busy}
                onClick={() => execute({ action: 'review' })}
              >
                Elegir carrito para continuar
              </button>
            ) : (
              <Link
                href={authenticated ? '/checkout' : '/sign-up-login'}
                className="btn-primary w-full justify-center"
              >
                {authenticated ? 'Revisar compra' : 'Iniciar sesión para comprar'}
              </Link>
            )}
            {message && (
              <a
                href={enterpriseWhatsApp(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm font-semibold text-green-800"
              >
                Consultar por WhatsApp
              </a>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
