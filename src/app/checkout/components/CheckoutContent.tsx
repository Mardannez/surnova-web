'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { useCart } from '@/components/CartProvider';
import { getCartPricing, money, type CartProductPreview } from '@/lib/cart';
import { HONDURAN_DEPARTMENTS } from '@/lib/mockData';
import { paymentMethods, type PaymentMethod } from '@/lib/paymentMethods';

type Step = 'shipping' | 'payment' | 'review';
export default function CheckoutContent({
  previews,
}: {
  previews: Record<string, CartProductPreview>;
}) {
  const [step, setStep] = useState<Step>('shipping');
  const [key, setKey] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | ''>('');
  const { ready, cart, authenticated, pending, error, orderNumber, busy, execute } = useCart();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    departamento: '',
    ciudad: '',
    direccion: '',
    referencia: '',
  });

  if (orderNumber)
    return (
      <section className="mx-auto max-w-xl p-8">
        <h1 className="text-2xl font-bold">Pedido recibido</h1>
        <p className="my-4">
          Tu número de pedido es <strong>{orderNumber}</strong>.
        </p>
        <Link href="/" className="btn-primary">
          Volver a la tienda
        </Link>
      </section>
    );
  if (!ready) return <div className="p-8 text-center">Cargando carrito…</div>;
  if (!authenticated || pending || !cart?.items.length)
    return (
      <div className="p-8 text-center">
        <p className="mb-4">{error || 'Revisa tu carrito antes de continuar.'}</p>
        <Link href="/cart" className="btn-primary">
          Volver al carrito
        </Link>
      </div>
    );

  const { lines, savingsCents, regularSubtotalCents } = getCartPricing(cart, previews);
  const payment = paymentMethods.find(({ id }) => id === paymentMethod);

  const navigateTo = (nextStep: Step) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateForm = (key: keyof typeof form, value: string) => {
    setKey('');
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('payment');
  };

  const confirmOrder = () => {
    if (!payment || !key || busy) return;
    void execute({
      action: 'checkout',
      key,
      paymentMethod: payment.id,
      address: {
        address_type: 'SHIPPING',
        full_name: (form.nombre + ' ' + form.apellido).trim(),
        phone: form.telefono,
        address_line_1: form.direccion,
        address_line_2: form.referencia,
        city: form.ciudad,
        state: form.departamento,
        country: 'HN',
      },
    });
  };

  const STEPS = [
    { id: 'shipping', label: 'Envío', num: 1 },
    { id: 'payment', label: 'Pago', num: 2 },
    { id: 'review', label: 'Revisión', num: 3 },
  ];

  const currentStepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">
          Inicio
        </Link>
        <Icon name="ChevronRightIcon" size={14} />
        <Link href="/cart" className="hover:text-foreground transition-colors">
          Carrito
        </Link>
        <Icon name="ChevronRightIcon" size={14} />
        <span className="text-foreground font-medium">Checkout</span>
      </nav>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < currentStepIndex
                    ? 'bg-green-500 text-white'
                    : i === currentStepIndex
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground border border-border'
                }`}
              >
                {i < currentStepIndex ? <Icon name="CheckIcon" size={16} /> : s.num}
              </div>
              <span
                className={`text-xs font-semibold ${i === currentStepIndex ? 'text-foreground' : 'text-muted-foreground'}`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`h-0.5 w-16 sm:w-24 mb-4 transition-all ${i < currentStepIndex ? 'bg-green-500' : 'bg-border'}`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main form */}
        <div className="lg:col-span-2">
          {/* STEP 1: Shipping */}
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit}>
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Icon name="TruckIcon" size={22} className="text-primary" />
                  Información de envío
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Carlos"
                      value={form.nombre}
                      onChange={(e) => updateForm('nombre', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Apellido *
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Martínez"
                      value={form.apellido}
                      onChange={(e) => updateForm('apellido', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      className="input-field"
                      placeholder="+504 9999-9999"
                      value={form.telefono}
                      onChange={(e) => updateForm('telefono', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Departamento *
                    </label>
                    <select
                      className="input-field"
                      value={form.departamento}
                      onChange={(e) => updateForm('departamento', e.target.value)}
                      required
                    >
                      <option value="">Seleccionar...</option>
                      {HONDURAN_DEPARTMENTS.map((dep) => (
                        <option key={dep} value={dep}>
                          {dep}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Ciudad / Municipio *
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Choluteca"
                      value={form.ciudad}
                      onChange={(e) => updateForm('ciudad', e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Dirección completa *
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Col. El Centro, Calle Principal, Casa #12"
                      value={form.direccion}
                      onChange={(e) => updateForm('direccion', e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1.5 block uppercase tracking-wide">
                      Referencia
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Frente al parque central, casa de color azul..."
                      value={form.referencia}
                      onChange={(e) => updateForm('referencia', e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button type="submit" className="btn-primary px-8 py-3 text-base gap-2">
                    Continuar al pago
                    <Icon name="ArrowRightIcon" size={18} />
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <form
              className="bg-card border border-border rounded-2xl p-6 shadow-sm"
              onSubmit={(event) => {
                event.preventDefault();
                if (!payment) return;
                if (!key) setKey(crypto.randomUUID());
                navigateTo('review');
              }}
            >
              <fieldset>
                <legend className="flex items-center gap-2 text-xl font-bold">
                  <Icon name="CreditCardIcon" size={22} />
                  Método de pago
                </legend>
                <p className="mt-2 mb-5 text-sm text-muted-foreground">
                  Selecciona cómo deseas pagar. La tienda coordinará el pago tras recibir el pedido.
                </p>
                <div className="space-y-3">
                  {paymentMethods.map(({ id, label, description, icon }) => (
                    <label
                      key={id}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-border p-4 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                    >
                      <span className="rounded-xl bg-muted p-2">
                        <Icon name={icon} size={20} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-bold">{label}</span>
                        <span className="block text-xs text-muted-foreground">{description}</span>
                      </span>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={id}
                        checked={paymentMethod === id}
                        required
                        onChange={() => {
                          setPaymentMethod(id);
                          setKey('');
                        }}
                        className="size-5 shrink-0 accent-primary"
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6 flex flex-wrap justify-between gap-3">
                <button
                  type="button"
                  className="btn-secondary px-5 py-3"
                  onClick={() => navigateTo('shipping')}
                >
                  Volver a envío
                </button>
                <button
                  type="submit"
                  disabled={!payment}
                  className="btn-primary px-5 py-3 disabled:opacity-50"
                >
                  Revisar pedido
                </button>
              </div>
            </form>
          )}

          {step === 'review' && payment && (
            <section className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4">Revisa tu pedido</h2>
              <h3 className="font-semibold">Dirección de envío</h3>
              <address className="not-italic my-3">
                {form.nombre} {form.apellido}
                <br />
                {form.direccion}
                <br />
                {form.referencia && (
                  <>
                    {form.referencia}
                    <br />
                  </>
                )}
                {form.ciudad}, {form.departamento}, Honduras
                <br />
                {form.telefono}
              </address>
              <h3 className="font-semibold">Método de pago</h3>
              <p className="mb-4">{payment.label}</p>
              <p>Al confirmar, registraremos tu pedido con los datos de envío y pago indicados.</p>
              {error && (
                <p role="alert" className="my-3 text-destructive">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => navigateTo('shipping')}
                  className="btn-secondary px-5 py-3"
                >
                  Editar dirección
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => navigateTo('payment')}
                  className="btn-secondary px-5 py-3"
                >
                  Cambiar método de pago
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={confirmOrder}
                  className="btn-primary px-5 py-3"
                >
                  {busy ? 'Confirmando…' : 'Confirmar pedido'}
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm sticky top-28">
            <h3 className="text-base font-bold text-foreground mb-4">Resumen</h3>
            <div className="flex flex-col gap-3 mb-4">
              {lines.map(({ item, regularCents, savingsCents }) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <span className="rounded-lg p-2 bg-muted text-sm font-bold">
                    {item.quantity} ×
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground line-clamp-2 leading-tight">
                      {item.product_name}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {item.variant_name}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    {savingsCents > 0 && (
                      <p className="text-xs text-slate-600">
                        <span className="sr-only">Precio normal </span>
                        <del>{money(regularCents / 100)}</del>
                      </p>
                    )}
                    <p
                      className={`text-sm font-bold ${savingsCents > 0 ? 'text-green-800' : 'text-foreground'}`}
                    >
                      {savingsCents > 0 && <span className="sr-only">Precio con descuento </span>}
                      {money(item.line_total)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 flex flex-col gap-2">
              {savingsCents > 0 && (
                <>
                  <div className="flex justify-between gap-3 text-sm text-slate-600">
                    <span>Subtotal a precio normal</span>
                    <del className="shrink-0">{money(regularSubtotalCents / 100)}</del>
                  </div>
                  <div className="flex justify-between gap-3 text-sm font-semibold text-green-800">
                    <span>Descuento</span>
                    <span>−{money(savingsCents / 100)}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                  {savingsCents > 0 ? 'Subtotal con descuento' : 'Subtotal'}
                </span>
                <span className="font-semibold">{money(cart.subtotal)}</span>
              </div>

              <div className="flex justify-between text-base font-bold border-t border-border pt-3 mt-1">
                <span>Total</span>
                <span className="text-lg">{money(cart.total)}</span>
              </div>
            </div>

            {form.departamento && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
                  Enviar a
                </p>
                <p className="text-xs text-foreground font-semibold">
                  {form.nombre} {form.apellido}
                </p>
                <p className="text-xs text-muted-foreground">
                  {form.ciudad}, {form.departamento}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
