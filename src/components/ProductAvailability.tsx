'use client';

import { useEffect, useState } from 'react';
import type { Availability } from '@/lib/catalog';
import { enterpriseWhatsApp } from '@/lib/site';
import Icon from './ui/AppIcon';
import { useCart } from './CartProvider';

const badgeColors: Record<Availability, string> = {
  Disponible: 'bg-green-100 text-green-800',
  'Bajo pedido': 'bg-amber-100 text-amber-900',
  Agotado: 'bg-red-100 text-red-800',
};

export function AvailabilityBadge({ status }: { status: Availability }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeColors[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function AvailabilityAction({
  status,
  name,
  sku,
  variantId,
  quantity = 1,
}: {
  status: Availability;
  name: string;
  sku: string;
  variantId?: string;
  quantity?: number;
}) {
  const { execute, busy, error } = useCart();
  const [attempted, setAttempted] = useState(false);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  const style =
    'flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-3 text-center text-xs font-bold sm:text-sm';
  if (status === 'Bajo pedido') {
    return (
      <a
        href={enterpriseWhatsApp(
          `Hola SURNOVA, quisiera consultar la disponibilidad de ${name} (SKU: ${sku}).`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={`${style} bg-green-800 text-white hover:bg-green-900`}
      >
        <Icon name="ChatBubbleLeftRightIcon" size={17} className="hidden shrink-0 sm:block" />
        Consultar disponibilidad
      </a>
    );
  }
  if (status !== 'Disponible' || !variantId) {
    return (
      <button
        type="button"
        disabled
        className={`${style} cursor-not-allowed bg-slate-100 text-slate-600`}
      >
        Agotado
      </button>
    );
  }
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setAttempted(true);
          setAdded(false);
          setAdded(await execute({ action: 'add', variant: variantId, quantity }));
        }}
        className={`${style} text-white ${added ? 'bg-green-700' : 'bg-primary hover:bg-secondary'}`}
      >
        <Icon name={added ? 'CheckIcon' : 'ShoppingCartIcon'} size={17} className="shrink-0" />
        {added ? '¡Agregado!' : 'Agregar al carrito'}
      </button>
      {attempted && error && (
        <p className="text-xs text-red-800" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
