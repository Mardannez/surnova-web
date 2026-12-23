'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { CartAction, CartState } from '@/lib/cart';
import CartDecision from './CartDecision';

type CartContextValue = CartState & {
  busy: boolean;
  ready: boolean;
  execute: (input: CartAction) => Promise<boolean>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('Falta CartProvider');
  return value;
}

const initial: CartState = { authenticated: false, cart: null, pending: false };

async function send(input: CartAction): Promise<CartState> {
  const response = await fetch('/api/store', {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', 'X-Surnova-Store': '1' },
    body: JSON.stringify(input),
  });
  const data = await response.json();
  if (typeof data.authenticated !== 'boolean') throw new Error('Respuesta inválida');
  return data;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [decision, setDecision] = useState(false);
  const queue = useRef(Promise.resolve());
  const previousPath = useRef<string | null>(null);
  const operations = useRef(0);
  const openedByLogin = useRef(false);

  function execute(input: CartAction): Promise<boolean> {
    operations.current++;
    setBusy(true);
    const run = async () => {
      try {
        // El bloqueo incluye la recepción de las cookies, también entre pestañas.
        const next = navigator.locks
          ? await navigator.locks.request('surnova-store', () => send(input))
          : await send(input);
        openedByLogin.current = input.action === 'login' && !!next.cart;
        setState((previous) => {
          const sameSession = previous.authenticated === next.authenticated;
          return {
            ...next,
            cart:
              next.cart ??
              (sameSession &&
              (input.action === 'register' ||
                (next.error && input.action !== 'open' && input.action !== 'restore'))
                ? previous.cart
                : null),
            guest: next.guest ?? (next.pending && sameSession ? previous.guest : undefined),
          };
        });
        if (!next.pending) setDecision(false);
        else if (next.guest || input.action === 'login' || input.action === 'review')
          setDecision(true);
        return !next.error;
      } catch {
        setState((previous) => ({
          ...previous,
          error: 'No se pudo conectar con la tienda. Vuelve a intentarlo.',
        }));
        return false;
      } finally {
        setReady(true);
        if (--operations.current === 0) setBusy(false);
      }
    };
    const task = queue.current.then(run);
    queue.current = task.then(() => undefined);
    return task;
  }

  useEffect(() => {
    if (previousPath.current === pathname) return;
    const first = previousPath.current === null;
    previousPath.current = pathname;
    if (pathname === '/cart' && openedByLogin.current) {
      openedByLogin.current = false;
      return;
    }
    if (pathname === '/cart' || pathname === '/checkout') void execute({ action: 'open' });
    else if (first) void execute({ action: 'restore' });
  }, [pathname]);

  return (
    <CartContext.Provider value={{ ...state, busy, ready, execute }}>
      {children}
      {decision && state.pending && <CartDecision onClose={() => setDecision(false)} />}
    </CartContext.Provider>
  );
}
