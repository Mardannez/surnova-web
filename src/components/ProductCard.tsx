'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { AvailabilityAction, AvailabilityBadge } from './ProductAvailability';
import { type CatalogProduct, formatPrice, productHref } from '@/lib/catalog';

interface ProductCardProps {
  product: CatalogProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [favorited, setFavorited] = useState(false);
  const rating = product.rating;

  return (
    <article className="product-card group relative h-full flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-muted aspect-square">
        <AppImage
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover product-card-img"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discount && <span className="badge-discount">-{product.discount}%</span>}
          {product.offer && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
              OFERTA
            </span>
          )}
        </div>
        {/* Favorite */}
        <button
          onClick={() => setFavorited(!favorited)}
          className="absolute z-10 top-2 right-2 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:scale-110 transition-transform"
          aria-label={favorited ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Icon
            name={favorited ? 'HeartIcon' : 'HeartIcon'}
            variant={favorited ? 'solid' : 'outline'}
            size={15}
            className={favorited ? 'text-red-500' : 'text-muted-foreground'}
          />
        </button>
        {/* Stock badge */}
        <div className="absolute bottom-2 left-2">
          <AvailabilityBadge status={product.availability} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-2 sm:p-4 gap-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground leading-snug">
          <Link
            href={productHref(product)}
            prefetch={false}
            className="after:absolute after:inset-0"
          >
            <span className="line-clamp-2">{product.name}</span>
          </Link>
        </h3>

        {/* Rating */}
        {rating != null && (
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Icon
                  key={i}
                  name="StarIcon"
                  variant={i < Math.floor(rating) ? 'solid' : 'outline'}
                  size={12}
                  className={i < Math.floor(rating) ? 'text-amber-400' : 'text-muted-foreground/30'}
                />
              ))}
            </div>
            <span className="text-[11px] text-muted-foreground">({product.reviews})</span>
          </div>
        )}

        {/* Price */}
        <div className="mt-auto pt-2 flex items-end justify-between">
          <div>
            <p className="text-base font-bold text-foreground">{formatPrice(product.price)}</p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>
        </div>
        <div className="relative flex">
          <AvailabilityAction
            key={product.sku}
            status={product.availability}
            variantId={product.variantId}
            name={product.name}
            sku={product.sku}
          />
        </div>
      </div>
    </article>
  );
}
