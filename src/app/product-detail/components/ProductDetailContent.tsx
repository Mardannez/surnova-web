'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { categoryHref, formatPrice, type CatalogProduct } from '@/lib/catalog';
import { AvailabilityAction, AvailabilityBadge } from '@/components/ProductAvailability';
import { enterpriseWhatsApp } from '@/lib/site';
import TechnicalSpecifications from './TechnicalSpecifications';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/CartProvider';

export default function ProductDetailContent({
  product: item,
  initialSku,
  children,
}: {
  product: CatalogProduct;
  initialSku?: string;
  children: React.ReactNode;
}) {
  const [selectedSku, setSelectedSku] = useState(
    item.variants.some((v) => v.sku === initialSku) ? initialSku! : item.sku
  );
  const { execute, busy, error } = useCart();
  const [buying, setBuying] = useState(false);
  const router = useRouter();
  const variant = item.variants.find((option) => option.sku === selectedSku);
  const product = { ...item, ...variant };
  const available = product.availability === 'Disponible' && !!product.variantId;
  const rating = product.rating;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favorited, setFavorited] = useState(false);
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
        <Link href="/" className="hover:text-foreground transition-colors">
          Inicio
        </Link>
        <Icon name="ChevronRightIcon" size={14} />
        <Link href="/catalog" className="hover:text-foreground transition-colors">
          Catálogo
        </Link>
        <Icon name="ChevronRightIcon" size={14} />
        <Link
          href={categoryHref(product.category)}
          className="hover:text-foreground transition-colors"
        >
          {product.categoryName ?? product.category}
        </Link>
        <Icon name="ChevronRightIcon" size={14} />
        <span className="text-foreground font-medium truncate max-w-[200px]">{product?.name}</span>
      </nav>
      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-2xl bg-muted border border-border aspect-square">
            <AppImage
              src={product?.images?.[selectedImage]}
              key={selectedImage}
              alt={`${product?.name} - imagen ${selectedImage + 1} - SURNOVA Honduras`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product?.discount && (
              <div className="absolute top-4 left-4 badge-discount text-sm px-2 py-1">
                -{product?.discount}%
              </div>
            )}
          </div>
          {product?.images?.length > 1 && (
            <div className="flex gap-3">
              {product?.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? 'border-primary shadow-md'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <AppImage
                    src={img}
                    alt={`${product?.name} miniatura ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex min-w-0 flex-col gap-5">
          {/* Brand & SKU */}
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
              {product?.brand}
            </span>
            <span className="max-w-full break-all text-xs text-muted-foreground bg-muted px-2 py-1 rounded font-mono">
              SKU: {product?.sku}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground leading-tight">
            {product?.name}
          </h1>

          {item.variants.length > 1 && (
            <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold">
              Variante
              <select
                className="input-field min-w-0"
                value={selectedSku}
                onChange={(event) => {
                  setSelectedSku(event.currentTarget.value);
                  setBuying(false);
                  setQuantity(1);
                }}
              >
                {item.variants.map((option) => (
                  <option key={option.sku} value={option.sku}>
                    {option.model ? option.model + ' · ' : ''}
                    {option.sku}
                  </option>
                ))}
              </select>
            </label>
          )}
          {/* Model */}
          <p className="text-sm text-muted-foreground">
            Modelo: <span className="font-semibold text-foreground">{product?.model}</span>
          </p>

          {/* Rating */}
          {rating != null && (
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="StarIcon"
                    variant={i < Math.floor(rating) ? 'solid' : 'outline'}
                    size={16}
                    className={
                      i < Math.floor(rating) ? 'text-amber-400' : 'text-muted-foreground/30'
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">{product?.rating}</span>
              <span className="text-sm text-muted-foreground">({product?.reviews} reseñas)</span>
            </div>
          )}
          {product.slug && <p>{product.description}</p>}

          {/* Price */}
          <div className="bg-muted/50 rounded-xl p-4 flex flex-col gap-2">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-extrabold text-foreground">
                {formatPrice(product?.price)}
              </span>
              {product?.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product?.originalPrice)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <div className="flex items-center gap-2">
                <span className="badge-discount">-{product?.discount}%</span>
                <span className="text-sm font-semibold text-green-600">
                  Ahorras {formatPrice(savings)}
                </span>
              </div>
            )}
          </div>

          {/* Availability */}
          <div className="flex flex-wrap items-center gap-3" aria-live="polite">
            <AvailabilityBadge status={product.availability} />
            {product.warranty && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Icon name="ShieldCheckIcon" size={14} className="text-primary" />
                {product.warranty}
              </span>
            )}
          </div>

          {/* Quantity */}
          {available && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-foreground">Cantidad:</span>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  aria-label="Disminuir cantidad"
                  disabled={quantity <= 1 || busy}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Icon name="MinusIcon" size={16} />
                </button>
                <span className="w-12 h-10 flex items-center justify-center font-bold text-sm border-x border-border">
                  {quantity}
                </span>
                <button
                  aria-label="Aumentar cantidad"
                  disabled={quantity >= 100 || busy}
                  onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Icon name="PlusIcon" size={16} />
                </button>
              </div>
            </div>
          )}
          {/* Actions */}
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <AvailabilityAction
                key={product.sku}
                status={product.availability}
                variantId={product.variantId}
                quantity={quantity}
                name={product.name}
                sku={product.sku}
              />
              <button
                onClick={() => setFavorited(!favorited)}
                className={`w-12 h-12 flex items-center justify-center rounded-xl border-2 transition-all ${
                  favorited
                    ? 'border-red-400 bg-red-50 text-red-500'
                    : 'border-border hover:border-primary text-muted-foreground'
                }`}
                aria-label="Favoritos"
              >
                <Icon name="HeartIcon" variant={favorited ? 'solid' : 'outline'} size={20} />
              </button>
            </div>
            {available && (
              <>
                <button
                  disabled={busy}
                  onClick={async () => {
                    setBuying(true);
                    if (
                      product.variantId &&
                      (await execute({ action: 'add', variant: product.variantId, quantity }))
                    )
                      router.push('/cart');
                  }}
                  className="btn-primary w-full py-3 text-base justify-center"
                >
                  Comprar ahora
                </button>
                {buying && error && (
                  <p role="alert" className="text-sm text-red-800">
                    {error}
                  </p>
                )}
                <a
                  href={enterpriseWhatsApp(
                    `Hola SURNOVA, estoy interesado en ${product.name}, SKU ${product.sku}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-green-300 bg-green-50 text-green-700 font-bold text-sm hover:bg-green-100 transition-all"
                >
                  <Icon name="ChatBubbleLeftRightIcon" size={18} />
                  Consultar por WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      </div>
      <TechnicalSpecifications specs={product.specs} />
      {children}
    </div>
  );
}
