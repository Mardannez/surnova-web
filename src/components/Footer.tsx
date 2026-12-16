import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { enterprise } from '@/lib/divisions';
import { enterpriseWhatsApp } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Main row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <Link href="/" aria-label="SURNOVA, inicio">
              <AppLogo width={168} alt="" className="rounded-md" />
            </Link>
            <span className="text-xs text-white/70 tracking-wide">Tecnología que transforma.</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            <Link
              href="/catalog"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Catálogo
            </Link>
            <Link
              href="/catalog?filter=ofertas"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Ofertas
            </Link>
            <Link
              href="/catalog?category=gaming"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Gaming
            </Link>
            <Link
              href="/sign-up-login"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Mi cuenta
            </Link>
            <Link
              href="/cart"
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              Carrito
            </Link>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href={enterpriseWhatsApp('Hola, quiero información sobre SURNOVA TECH.')}
              aria-label="WhatsApp"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-accent hover:border-accent transition-all"
            >
              <Icon name="ChatBubbleLeftRightIcon" size={16} />
            </a>
          </div>
        </div>

        <nav
          aria-label="Soluciones empresariales"
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm"
        >
          <span className="w-full font-bold text-white lg:w-auto">Soluciones empresariales</span>
          {enterprise.map((division) => (
            <Link
              key={division.id}
              href={division.href}
              className="text-white/75 hover:text-accent"
            >
              {division.name}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/70">
            © 2026 SURNOVA · Choluteca, Honduras. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
