'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

import type { MainPromotion } from '@/lib/mainPromotions';

const accentColor = '#E8FF47';
const priceFormatter = new Intl.NumberFormat('es-HN', { style: 'currency', currency: 'HNL' });
const formatPrice = (price: number) => priceFormatter.format(price);

export default function HeroSection({ slides }: { slides: MainPromotion[] }) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number, dir: 'next' | 'prev' = 'next') => {
      if (isAnimating) return;
      setDirection(dir);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setIsAnimating(false);
      }, 350);
    },
    [isAnimating]
  );

  const goNext = useCallback(() => {
    goTo((current + 1) % slides.length, 'next');
  }, [current, goTo, slides.length]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, 'prev');
  }, [current, goTo, slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;
    intervalRef.current = setInterval(goNext, 5500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [goNext, slides.length]);

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(goNext, 5500);
  };

  const handleDotClick = (i: number) => {
    const dir = i > current ? 'next' : 'prev';
    goTo(i, dir);
    resetInterval();
  };

  const handlePrev = () => {
    goPrev();
    resetInterval();
  };
  const handleNext = () => {
    goNext();
    resetInterval();
  };

  const slide = slides[current];
  if (!slide) {
    return (
      <section className="hero-dark-bg">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <h1 className="text-hero-xl text-white">Tecnología que transforma</h1>
          <Link
            href="/catalog"
            className="mt-6 inline-flex rounded-xl bg-accent px-7 py-3 font-bold text-accent-foreground"
          >
            Explorar catálogo
          </Link>
        </div>
      </section>
    );
  }
  const { savings } = slide;
  const hasDiscount = savings > 0;

  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: '88vh' }}
      aria-label="Carrusel de productos destacados SURNOVA"
    >
      {/* Background */}
      <div className="hero-dark-bg absolute inset-0" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, ${accentColor} 1px, transparent 1px), linear-gradient(to bottom, ${accentColor} 1px, transparent 1px)`,
          backgroundSize: '52px 52px',
          transition: 'background-image 0.7s',
        }}
      />

      {/* Glow blob */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 600,
          height: 600,
          top: '10%',
          right: '-8%',
          background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)`,
          filter: 'blur(60px)',
          transition: 'background 0.7s',
        }}
      />

      {/* Slide content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center"
        style={{ minHeight: '88vh' }}
      >
        <div
          className="w-full grid md:grid-cols-2 gap-8 lg:gap-16 items-center py-16"
          style={{
            opacity: isAnimating ? 0 : 1,
            transform: isAnimating
              ? `translateX(${direction === 'next' ? '-32px' : '32px'})`
              : 'translateX(0)',
            transition:
              'opacity 0.35s cubic-bezier(0.22,1,0.36,1), transform 0.35s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          {/* Left: Text content */}
          <div className="flex flex-col gap-5">
            {/* Category + badge row */}
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.35em] px-3 py-1 rounded-full border"
                style={{
                  color: accentColor,
                  borderColor: `${accentColor}40`,
                  background: `${accentColor}12`,
                }}
              >
                {slide.categoryLabel}
              </span>
              {slide.badge && (
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/50">
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ background: accentColor }}
                  />

                  {slide.badge}
                </span>
              )}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
              {slide.headline}
            </h1>

            {/* Subheadline */}
            <p className="text-white/55 text-base sm:text-lg font-light leading-relaxed max-w-md">
              {slide.subheadline}
            </p>

            {/* Product info card */}
            <div
              className="flex flex-col gap-3 p-4 rounded-2xl border"
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] text-white/40 uppercase tracking-wider font-medium mb-0.5">
                    {slide.brand}
                  </p>
                  <p className="text-white font-semibold text-sm leading-snug">
                    {slide.productName}
                  </p>
                </div>
                {hasDiscount && (
                  <div
                    className="shrink-0 flex items-center justify-center rounded-xl px-3 py-1.5"
                    style={{ background: accentColor }}
                  >
                    <span className="text-black font-extrabold text-sm">-{slide.discount}%</span>
                  </div>
                )}
              </div>

              {/* Pricing */}
              <div className="flex items-end gap-3">
                <span className="text-3xl font-extrabold text-white">
                  {formatPrice(slide.salePrice)}
                </span>
                {hasDiscount && (
                  <span className="text-white/35 text-sm line-through mb-1">
                    {formatPrice(slide.originalPrice)}
                  </span>
                )}
              </div>

              {hasDiscount && (
                <div className="flex items-center gap-2">
                  <Icon name="TagIcon" size={13} className="text-white/40" />
                  <span className="text-xs text-white/50">
                    Ahorras{' '}
                    <span className="font-bold" style={{ color: accentColor }}>
                      {formatPrice(savings)}
                    </span>
                  </span>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              {slide.ctaHref && (
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                  style={{
                    background: accentColor,
                    color: '#0a0f1e',
                  }}
                >
                  {slide.ctaLabel}
                  <Icon name="ArrowRightIcon" size={16} />
                </Link>
              )}
              {slide.secondaryHref && (
                <Link
                  href={slide.secondaryHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-semibold text-sm text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200"
                  style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                >
                  {slide.secondaryLabel}
                </Link>
              )}
            </div>
          </div>

          {/* Right: Product image */}
          <div className="relative flex items-center justify-center">
            <div
              className="relative w-full max-w-lg rounded-3xl overflow-hidden border"
              style={{
                borderColor: `${accentColor}20`,
                boxShadow: `0 32px 80px -16px ${accentColor}20, 0 0 0 1px rgba(255,255,255,0.04)`,
              }}
            >
              {/* Gradient overlay on image */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}10 0%, transparent 60%)`,
                }}
              />

              <AppImage
                key={slide.image}
                src={slide.image}
                alt={slide.imageAlt}
                width={640}
                height={420}
                priority={current === 0}
                className="w-full object-cover aspect-[4/3]"
              />
            </div>

            {hasDiscount && (
              <div
                className="absolute -left-2 md:-left-6 top-1/2 -translate-y-1/2 rounded-2xl p-3.5 border flex items-center gap-3 shadow-2xl"
                style={{
                  background: 'rgba(10,15,30,0.85)',
                  borderColor: `${accentColor}30`,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${accentColor}20` }}
                >
                  <Icon name="TagIcon" size={18} style={{ color: accentColor }} />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                    Descuento
                  </p>
                  <p className="text-sm font-extrabold text-white">-{slide.discount}% OFF</p>
                </div>
              </div>
            )}

            {slide.shipping && (
              <div
                className="absolute -right-2 md:-right-4 bottom-10 rounded-2xl p-3.5 border flex items-center gap-3 shadow-2xl"
                style={{
                  background: 'rgba(10,15,30,0.85)',
                  borderColor: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Icon name="TruckIcon" size={18} className="text-white/70" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                    Envío
                  </p>
                  <p className="text-sm font-bold text-white">{slide.shipping}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            aria-label="Slide anterior"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/15 bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 hover:border-white/30 transition-all duration-200"
          >
            <Icon name="ChevronLeftIcon" size={20} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Siguiente slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/15 bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 hover:border-white/30 transition-all duration-200"
          >
            <Icon name="ChevronRightIcon" size={20} />
          </button>

          {/* Dot indicators + slide counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  aria-current={i === current}
                  onClick={() => handleDotClick(i)}
                  aria-label={`Ir al slide ${i + 1}: ${s.categoryLabel}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? 28 : 8,
                    height: 8,
                    background: i === current ? accentColor : 'rgba(255,255,255,0.25)',
                  }}
                />
              ))}
            </div>
            {/* Counter */}
            <span className="text-[11px] font-bold text-white/30 tabular-nums">
              {current + 1} / {slides.length}
            </span>
          </div>

          {slides.length <= 6 && (
            <div className="absolute bottom-6 right-6 z-20 hidden lg:flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => handleDotClick(i)}
                  className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all duration-200"
                  style={{
                    color: i === current ? '#0a0f1e' : 'rgba(255,255,255,0.4)',
                    background: i === current ? accentColor : 'transparent',
                    borderColor: i === current ? accentColor : 'rgba(255,255,255,0.12)',
                  }}
                >
                  {s.categoryLabel}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
