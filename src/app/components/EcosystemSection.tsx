import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { divisions } from '@/lib/divisions';

export default function EcosystemSection() {
  return (
    <section aria-labelledby="ecosystem" className="mx-auto max-w-7xl px-4 py-16">
      <h2 id="ecosystem" className="text-section-title">
        Nuestro ecosistema tecnológico
      </h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        En SURNOVA TECH conectamos productos, software, inteligencia artificial y servicios
        especializados para transformar personas y empresas.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {divisions.map((division) => (
          <Link
            key={division.id}
            href={division.href}
            aria-label={division.name}
            className="group flex flex-col rounded-2xl border border-border bg-white p-5 transition-shadow hover:shadow-md focus-visible:outline-primary"
          >
            <div className="flex items-center justify-between gap-4">
              <AppLogo
                variant={division.id}
                width={172}
                alt={division.name}
                className="rounded-lg"
              />
              <Icon
                name="ArrowUpRightIcon"
                size={20}
                className="shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
              />
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700">
              {division.summary}
            </p>
            {'lines' in division && division.lines && (
              <span className="mt-2 text-xs font-semibold text-slate-600">En desarrollo</span>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
