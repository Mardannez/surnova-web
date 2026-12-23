'use client';

import { useEffect, useRef, useState } from 'react';
import { money, units, type Cart } from '@/lib/cart';
import { useCart } from './CartProvider';

function Summary({ title, cart }: { title: string; cart: Cart }) {
  return (
    <section className="min-w-0 rounded-xl border border-border bg-muted/50 p-4 text-sm">
      <h3 className="font-bold">
        {title} ({units(cart)})
      </h3>
      <ul className="my-3 max-h-40 space-y-2 overflow-y-auto">
        {cart.items.map((item) => (
          <li key={item.id} className="break-words">
            {item.quantity} × {item.product_name} · {item.variant_name}
          </li>
        ))}
      </ul>
      <strong>{money(cart.total)}</strong>
    </section>
  );
}

export default function CartDecision({ onClose }: { onClose: () => void }) {
  const { cart, guest, error, busy, execute } = useCart();
  const [confirming, setConfirming] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  const emptyAccount = cart && !cart.items.length;
  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-choice"
      className="m-auto max-h-[90dvh] w-[min(94vw,38rem)] overflow-auto rounded-2xl bg-white p-5 text-primary shadow-xl backdrop:bg-black/60 sm:p-7"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
    >
      <h2 id="cart-choice" className="text-2xl font-extrabold">
        {emptyAccount ? 'Recupera tu carrito de invitado' : 'Tienes dos carritos'}
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        {emptyAccount
          ? 'Tu cuenta está vacía. Conservamos el carrito de invitado para que puedas volver a vincularlo.'
          : 'Elige qué artículos quieres conservar en tu cuenta. Los dos carritos no se combinan.'}
      </p>
      <div className="my-5 grid gap-3 sm:grid-cols-2">
        {cart && <Summary title="Mi cuenta" cart={cart} />}
        {guest && <Summary title="Como invitado" cart={guest} />}
      </div>
      {error && (
        <p role="alert" className="mb-4 text-sm text-red-800">
          {error}
        </p>
      )}
      <fieldset
        disabled={busy}
        className="flex flex-col gap-3 disabled:opacity-60 [&_button]:whitespace-normal"
      >
        {confirming && cart && guest && !emptyAccount ? (
          <>
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950">
              Se quitarán todos los artículos del carrito de tu cuenta para sustituirlos por los de
              invitado. ¿Confirmas el reemplazo?
            </p>
            <button
              className="rounded-xl bg-red-700 p-3 font-bold text-white"
              onClick={() => {
                setConfirming(false);
                void execute({
                  action: 'replace',
                  accountId: cart.id,
                  updated: cart.updated_at,
                  guestId: guest.id,
                });
              }}
            >
              Confirmar reemplazo
            </button>
            <button className="btn-secondary" onClick={() => setConfirming(false)}>
              Cancelar
            </button>
          </>
        ) : (
          <>
            {!cart || !guest ? (
              <button className="btn-dark" onClick={() => execute({ action: 'review' })}>
                Revisar carritos
              </button>
            ) : emptyAccount ? (
              <button className="btn-primary" onClick={() => execute({ action: 'retry' })}>
                Reintentar vinculación
              </button>
            ) : null}
            {cart && !emptyAccount && (
              <button className="btn-dark" onClick={() => execute({ action: 'keep' })}>
                Usar el carrito de mi cuenta
              </button>
            )}
            {cart && guest && !emptyAccount && (
              <button
                className="rounded-xl border border-primary px-4 py-3 text-sm font-bold"
                onClick={() => setConfirming(true)}
              >
                Reemplazar el de mi cuenta por el que acabo de armar
              </button>
            )}
            <button className="p-2 font-semibold underline" onClick={onClose}>
              Decidir después
            </button>
          </>
        )}
      </fieldset>
    </dialog>
  );
}
