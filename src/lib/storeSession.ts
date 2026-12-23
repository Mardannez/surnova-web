import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { apiFetch, apiUrl } from './api';
import type { Cart } from './cart';

type Access = 'public' | 'guest' | 'account' | 'adopt';
const DAY = 86400;
const GUEST = 'sn-guest';
const ACCESS = 'sn-access';
const REFRESH = 'sn-refresh';
const GUEST_ID = 'sn-guest-id';
const HAS_ITEMS = 'sn-guest-items';

export class StoreError extends Error {
  constructor(
    message: string,
    readonly status = 400,
    readonly invalidGuest = false
  ) {
    super(message);
  }
}

function firstMessage(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') return firstMessage(Object.values(value)[0]);
}

// Una instancia por petición. Las credenciales nunca forman parte del JSON para React.
export class StoreSession {
  private jar = new Map<string, string>();
  private changes = new Map<string, number>();
  constructor(private request: NextRequest) {
    for (const cookie of request.cookies.getAll()) this.jar.set(cookie.name, cookie.value);
  }

  get authenticated() {
    return !!this.jar.get(ACCESS) || !!this.jar.get(REFRESH);
  }
  get guestId() {
    return this.jar.get(GUEST_ID);
  }
  get hasGuest() {
    return !!this.jar.get(GUEST);
  }
  get guestHasItems() {
    return this.hasGuest && this.jar.get(HAS_ITEMS) === '1';
  }

  private set(key: string, value = '', days = 0) {
    this.jar.set(key, value);
    this.changes.set(key, days * DAY);
  }

  respond(data: object, status = 200) {
    const response = NextResponse.json(data, {
      status,
      headers: { 'Cache-Control': 'private, no-store' },
    });
    for (const [key, maxAge] of this.changes) {
      response.cookies.set(key, this.jar.get(key) ?? '', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/api/store',
        maxAge,
        secure: this.request.nextUrl.protocol === 'https:',
      });
    }
    return response;
  }

  forgetGuest() {
    this.set(GUEST);
    this.set(GUEST_ID);
    this.set(HAS_ITEMS);
  }

  private forgetAccount() {
    this.set(ACCESS);
    this.set(REFRESH);
  }

  private async tokens(kind: 'login' | 'refresh', body: object) {
    const response = await this.send('public', 'auth/' + kind + '/', 'POST', body);
    const tokens = await response.json();
    if (!tokens.access || !tokens.refresh)
      throw new StoreError('Respuesta de sesión incompleta.', 502);
    this.set(ACCESS, tokens.access, 7);
    this.set(REFRESH, tokens.refresh, 7);
  }

  login(credentials: object) {
    return this.tokens('login', credentials);
  }

  async logout() {
    try {
      if (this.authenticated) await this.send('account', 'auth/logout/', 'POST');
    } finally {
      this.forgetAccount();
    }
  }

  private async renew() {
    const refresh = this.jar.get(REFRESH);
    try {
      if (!refresh) throw new StoreError('Inicia sesión.', 401);
      await this.tokens('refresh', { refresh });
    } catch (error) {
      if (error instanceof StoreError && [400, 401].includes(error.status)) {
        this.forgetAccount();
        throw new StoreError('Tu sesión venció. Vuelve a iniciar sesión.', 401);
      }
      throw error;
    }
  }

  async send(
    mode: Access,
    path: string,
    method = 'GET',
    body?: object,
    retry = true,
    idempotencyKey?: string
  ): Promise<Response> {
    const headers = new Headers();
    if (idempotencyKey) headers.set('Idempotency-Key', idempotencyKey);
    const account = mode === 'account' || mode === 'adopt';
    if (account) {
      if (!this.jar.get(ACCESS)) await this.renew();
      headers.set('Authorization', 'Bearer ' + this.jar.get(ACCESS));
    }
    if (mode === 'guest' || mode === 'adopt') {
      const token = this.jar.get(GUEST);
      if (token) headers.set('X-Cart-Token', token);
      else if (mode === 'adopt' || method !== 'GET')
        throw new StoreError('Vuelve a abrir el carrito.');
    }
    if (path === 'auth/logout/') body = { refresh: this.jar.get(REFRESH) };
    if (body) headers.set('Content-Type', 'application/json');
    const response = await apiFetch(apiUrl(path), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (account && response.status === 401 && retry) {
      await this.renew();
      return this.send(mode, path, method, body, false, idempotencyKey);
    }
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      const message =
        path === 'auth/login/' && response.status === 401
          ? 'Correo o contraseña incorrectos.'
          : (firstMessage(data?.error?.details) ?? 'La tienda no pudo completar la operación.');
      const invalidGuest =
        mode === 'guest' &&
        path === 'cart/' &&
        (data?.error?.code === 'not_found' || !!data?.error?.details?.cart_token);
      throw new StoreError(message, response.status, invalidGuest);
    }
    return response;
  }

  async cart(
    mode: Exclude<Access, 'public'>,
    suffix = '',
    method = 'GET',
    body?: object
  ): Promise<Cart> {
    const response = await this.send(mode, 'cart/' + suffix, method, body);
    const cart: Cart = await response.json();
    if (!cart?.id || !Array.isArray(cart.items))
      throw new StoreError('Respuesta de carrito inválida.', 502);
    if (mode === 'guest') {
      const token = response.headers.get('X-Cart-Token') || this.jar.get(GUEST);
      if (!token) throw new StoreError('Django no devolvió el identificador de invitado.', 502);
      if (this.guestId && cart.id !== this.guestId)
        throw new StoreError('El carrito de invitado cambió. Recarga la página.', 409);
      this.set(GUEST, token, 30);
      this.set(GUEST_ID, cart.id, 30);
      this.set(HAS_ITEMS, cart.items.length ? '1' : '0', 30);
    }
    if (mode === 'adopt') {
      if (cart.id !== this.guestId || !cart.items.length)
        throw new StoreError('No se pudo verificar la vinculación del carrito.', 502);
      this.forgetGuest();
    }
    return cart;
  }
}
