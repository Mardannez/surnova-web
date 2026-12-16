'use client';
import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';
import { enterpriseWhatsApp } from '@/lib/site';

const BUSINESS_FEATURES = [
  {
    icon: 'BuildingOfficeIcon',
    title: 'Cotizaciones personalizadas',
    desc: 'Precios especiales para compras en volumen',
  },
  {
    icon: 'TruckIcon',
    title: 'Entrega empresarial',
    desc: 'Coordinamos entrega en su oficina o empresa',
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'Garantía extendida',
    desc: 'Opciones de garantía y soporte técnico',
  },
  {
    icon: 'DocumentTextIcon',
    title: 'Facturación formal',
    desc: 'Factura con CAI para deducción fiscal',
  },
];

export default function BusinessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    empresa: '',
    nombre: '',
    email: '',
    telefono: '',
    descripcion: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.reveal-up');
            items.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      'Hola, quisiera una cotización empresarial.',
      `Empresa: ${formData.empresa}`,
      `Contacto: ${formData.nombre}`,
      `Correo: ${formData.email}`,
      `Teléfono: ${formData.telefono}`,
      formData.descripcion,
    ].join('\n');
    window.open(enterpriseWhatsApp(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={sectionRef} className="py-14 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="flex flex-col gap-6">
            <div className="reveal-up">
              <h2>
                <AppLogo
                  variant="business"
                  width={240}
                  alt="SURNOVA Business"
                  className="rounded-xl"
                />
              </h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                Equipamos empresas, instituciones y equipos de trabajo con tecnología confiable.
                Cotizaciones personalizadas para compras en volumen.
              </p>
            </div>
            <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BUSINESS_FEATURES.map((feat, i) => (
                <div
                  key={feat.title}
                  className="flex gap-3 p-4 rounded-xl bg-card border border-border"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 shrink-0 bg-primary rounded-lg flex items-center justify-center">
                    <Icon
                      name={feat.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{feat.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quote form */}
          <div className="reveal-up">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-1">Solicitar cotización</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Completa tus datos para revisar y enviar la solicitud en WhatsApp.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="text-xs font-semibold text-muted-foreground mb-1 block"
                    >
                      Empresa
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      className="input-field"
                      placeholder="Nombre empresa"
                      value={formData.empresa}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, empresa: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-contact"
                      className="text-xs font-semibold text-muted-foreground mb-1 block"
                    >
                      Contacto
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      className="input-field"
                      placeholder="Su nombre"
                      value={formData.nombre}
                      onChange={(e) => setFormData((prev) => ({ ...prev, nombre: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="text-xs font-semibold text-muted-foreground mb-1 block"
                    >
                      Email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      className="input-field"
                      placeholder="empresa@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="text-xs font-semibold text-muted-foreground mb-1 block"
                    >
                      Teléfono
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      className="input-field"
                      placeholder="+504 9999-9999"
                      value={formData.telefono}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, telefono: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="quote-need"
                    className="text-xs font-semibold text-muted-foreground mb-1 block"
                  >
                    ¿Qué necesita?
                  </label>
                  <textarea
                    id="quote-need"
                    className="input-field resize-none"
                    rows={3}
                    placeholder="Ej: 10 laptops para oficina, presupuesto L 200,000..."
                    value={formData.descripcion}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, descripcion: e.target.value }))
                    }
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-3 text-base">
                  Continuar en WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
