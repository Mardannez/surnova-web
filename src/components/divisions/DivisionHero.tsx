import Image from 'next/image';
import type { EnterpriseDivision } from '@/lib/divisions';
import { enterpriseWhatsApp } from '@/lib/site';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function DivisionHero({ division }: { division: EnterpriseDivision }) {
  const preview = division.lines !== null;
  return (
    <section className="bg-[#19192B] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <AppLogo width={204} variant={division.id} alt={division.name} />
          {preview && (
            <p className="mt-6 text-sm font-semibold text-[#E4FF40]">División en desarrollo</p>
          )}
          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-[3.5rem]">
            {division.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {division.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-bold">
            {preview ? (
              <a
                className="flex items-center gap-3 rounded-xl bg-[#E4FF40] px-5 py-3.5 text-primary hover:bg-white"
                href={enterpriseWhatsApp(
                  `Hola, quisiera información sobre las líneas en desarrollo de ${division.name}.`
                )}
              >
                <Icon name="ChatBubbleLeftRightIcon" size={20} />
                Solicitar información por WhatsApp
              </a>
            ) : (
              <>
                <a
                  href="#diagnostico"
                  className="rounded-xl bg-[#E4FF40] px-5 py-3.5 text-primary hover:bg-white"
                >
                  Solicitar diagnóstico tecnológico
                </a>
                <a href="#soluciones" className="flex items-center gap-2 py-3 hover:text-[#E4FF40]">
                  Explorar soluciones <Icon name="ArrowDownIcon" size={18} />
                </a>
              </>
            )}
          </div>
        </div>
        {preview ? (
          <div aria-hidden="true" className="hidden justify-center lg:flex">
            <div className="grid size-72 place-items-center rounded-full border border-white/15 ring-1 ring-white/10 ring-offset-[38px] ring-offset-[#19192B]">
              <Icon name={division.icon} size={138} strokeWidth={1} className="text-[#E4FF40]" />
            </div>
          </div>
        ) : (
          <Image
            src="/assets/images/solutions.png"
            width={1448}
            height={1086}
            alt="Dos profesionales revisan un panel de datos y el código de una aplicación empresarial."
            priority
            sizes="(min-width: 1280px) 566px, (min-width: 1024px) 45vw, 100vw"
            className="w-full rounded-3xl"
          />
        )}
      </div>
    </section>
  );
}
