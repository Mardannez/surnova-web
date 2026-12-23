import { NextResponse, type NextRequest } from 'next/server';
import { paymentMethods } from '@/lib/paymentMethods';
import { StoreSession, StoreError } from '@/lib/storeSession';
import { validQuantity, type Cart, type CartAction, type CartState } from '@/lib/cart';

const uuid = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (
    request.headers.get('x-surnova-store') !== '1' ||
    (origin !== null &&
      (!URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')))
  ) {
    return NextResponse.json({ error: 'Origen no permitido.' }, { status: 403 });
  }
  const session = new StoreSession(request);
  let cart: Cart | null = null;
  let guest: Cart | undefined;
  function result(error?: string, status = 200) {
    const state: CartState = {
      authenticated: session.authenticated,
      cart,
      guest,
      pending: session.authenticated && session.guestHasItems,
      error,
    };
    return session.respond(state, status);
  }

  async function review() {
    cart = await session.cart('account');
    // Una respuesta perdida puede haber vinculado el carrito y revocado el token.
    if (cart.id === session.guestId) {
      session.forgetGuest();
      return;
    }
    guest = await session.cart('guest');
    if (!guest.items.length) {
      session.forgetGuest();
      guest = undefined;
    }
  }

  async function adopt() {
    try {
      cart = await session.cart('adopt');
      guest = undefined;
    } catch (error) {
      if (!(error instanceof StoreError && error.status === 409)) throw error;
      await review();
    }
  }

  try {
    const input: CartAction = await request.json();
    const mode = session.authenticated ? 'account' : 'guest';
    switch (input.action) {
      case 'restore':
      case 'open':
        if (input.action === 'restore' && !session.authenticated && !session.hasGuest) break;
        try {
          cart = await session.cart(mode);
        } catch (error) {
          // Un token vencido no debe bloquear compras futuras. Nunca se descarta
          // mientras se decide entre dos carritos ni al reintentar la adopción.
          if (session.hasGuest && error instanceof StoreError && error.invalidGuest) {
            session.forgetGuest();
            return result(
              'El carrito de invitado ya no está disponible. Vuelve a cargar para iniciar otro.',
              error.status
            );
          }
          throw error;
        }
        break;
      case 'checkout': {
        if (!session.authenticated || session.guestHasItems)
          throw new StoreError('Revisa tu carrito antes de confirmar el pedido.', 409);
        if (!uuid.test(input.key)) throw new StoreError('Identificador de pedido inválido.');
        const payment = paymentMethods.find(({ id }) => id === input.paymentMethod);
        if (!payment) throw new StoreError('Selecciona un método de pago válido.');
        const response = await session.send(
          'account',
          'checkout/',
          'POST',
          { addresses: [input.address], notes: 'Método de pago elegido: ' + payment.label },
          true,
          input.key
        );
        const order = await response.json();
        return session.respond({
          authenticated: true,
          pending: false,
          cart: null,
          orderNumber: order.public_number,
        });
      }
      case 'register':
        await session.send('public', 'auth/register/', 'POST', input.credentials);
        break;
      case 'login':
        await session.login(input.credentials);
        if (session.guestHasItems) await adopt();
        else {
          session.forgetGuest();
          cart = await session.cart('account');
        }
        break;
      case 'logout':
        await session.logout();
        if (session.hasGuest) cart = await session.cart('guest');
        break;
      case 'keep':
      case 'review':
      case 'retry':
      case 'replace': {
        if (!session.authenticated || !session.guestHasItems || !session.guestId)
          throw new StoreError('La decisión del carrito cambió. Vuelve a cargarlo.', 409);
        if (input.action === 'keep') {
          cart = await session.cart('account');
          session.forgetGuest();
        } else if (input.action === 'review') await review();
        else if (input.action === 'retry') await adopt();
        else if (input.action === 'replace') {
          // Solo esta opción, tras confirmar, puede vaciar el carrito de la cuenta.
          guest = await session.cart('guest');
          if (guest.id !== input.guestId || !guest.items.length)
            throw new StoreError('No se encontró el carrito de invitado. No se vació tu cuenta.');
          cart = await session.cart('account');
          if (cart.id !== input.accountId || cart.updated_at !== input.updated) {
            return result(
              'El carrito de la cuenta cambió. Revisa los artículos y confirma de nuevo.',
              409
            );
          }
          if (cart.items.length) {
            cart = await session.cart('account', 'clear/', 'DELETE');
            if (cart.items.length)
              throw new StoreError('No se pudo vaciar el carrito de tu cuenta.', 502);
          }
          await adopt();
        }
        break;
      }
      case 'add':
        if (!uuid.test(input.variant) || !validQuantity(input.quantity))
          throw new StoreError('Revisa la variante y la cantidad (1 a 100).');
        if (mode === 'guest' && !session.hasGuest) await session.cart('guest');
        cart = await session.cart(mode, 'items/', 'POST', {
          variant: input.variant,
          quantity: input.quantity,
        });
        break;
      case 'update':
      case 'remove':
        if (!uuid.test(input.id)) throw new StoreError('Línea de carrito inválida.');
        if (input.action === 'update') {
          if (!validQuantity(input.quantity))
            throw new StoreError('Elige una cantidad entera entre 1 y 100.');
          cart = await session.cart(mode, 'items/' + input.id + '/', 'PATCH', {
            quantity: input.quantity,
          });
        } else cart = await session.cart(mode, 'items/' + input.id + '/', 'DELETE');
        break;
      case 'clear':
        cart = await session.cart(mode, 'clear/', 'DELETE');
        break;
      default:
        throw new StoreError('Operación desconocida.');
    }
    return result();
  } catch (error) {
    const failure =
      error instanceof StoreError
        ? error
        : new StoreError('No se pudo conectar con la tienda. Vuelve a intentarlo.', 502);
    return result(failure.message, failure.status);
  }
}
