import Icon from '@/components/ui/AppIcon';
import ServiceCard from './ServiceCard';
import DiagnosticForm from './DiagnosticForm';

const services = [
  {
    icon: 'Squares2X2Icon',
    title: 'Sistemas de gestión personalizados',
    description:
      'Desarrollamos plataformas administrativas adaptadas a los procesos de tu empresa.',
    example: 'controlar existencias por sucursal y aprobar compras según el presupuesto.',
  },
  {
    icon: 'DevicePhoneMobileIcon',
    title: 'Aplicaciones web y móviles',
    description: 'Creamos aplicaciones web, móviles y PWA para los equipos de oficina y de campo.',
    example: 'registrar visitas desde el teléfono y consultar su avance en la oficina.',
  },
  {
    icon: 'ClipboardDocumentCheckIcon',
    title: 'Digitalización de procesos operativos',
    description:
      'Organizamos solicitudes, órdenes de trabajo, documentos y aprobaciones en un mismo flujo.',
    example: 'seguir una orden de mantenimiento desde el reporte hasta la firma de conformidad.',
  },
  {
    icon: 'ArrowsRightLeftIcon',
    title: 'Integraciones y APIs',
    description: 'Conectamos sistemas internos, plataformas externas y bases de datos.',
    example: 'actualizar el inventario de la tienda virtual después de cada venta en caja.',
  },
  {
    icon: 'ArrowPathIcon',
    title: 'Modernización de software',
    description:
      'Migramos aplicaciones existentes a arquitecturas que facilitan el mantenimiento y el crecimiento.',
    example: 'llevar una aplicación de escritorio a la web por módulos, conservando el historial.',
  },
];

const benefits = [
  'Reducir las tareas manuales',
  'Centralizar la información',
  'Optimizar las operaciones',
  'Integrar sistemas',
  'Ampliar la capacidad tecnológica al crecer',
  'Mejorar la productividad del equipo',
];

const industries = [
  [
    'BuildingStorefrontIcon',
    'Comercio y distribución',
    'Sincronizar precios, pedidos y existencias entre sucursales.',
  ],
  ['HeartIcon', 'Salud', 'Organizar agendas, turnos y recordatorios de citas.'],
  [
    'BellAlertIcon',
    'Restaurantes y hospitalidad',
    'Coordinar reservas, ocupación y pedidos de cocina.',
  ],
  ['SunIcon', 'Agroindustria', 'Registrar labores de campo y rastrear lotes de producción.'],
  [
    'BriefcaseIcon',
    'Servicios profesionales',
    'Consultar expedientes, horas trabajadas y entregables por cliente.',
  ],
  ['TruckIcon', 'Logística y transporte', 'Planificar rutas y registrar entregas desde el móvil.'],
  [
    'WrenchScrewdriverIcon',
    'Construcción y mantenimiento',
    'Controlar materiales y avances de obra por cuadrilla.',
  ],
  [
    'AcademicCapIcon',
    'Educación',
    'Gestionar matrículas, asistencia y comunicación con las familias.',
  ],
];

const stages = [
  ['Diagnóstico', 'Conocemos a tu equipo y cómo trabaja hoy.'],
  ['Análisis', 'Identificamos oportunidades y acordamos los requisitos.'],
  ['Diseño', 'Definimos la arquitectura y la experiencia de usuario.'],
  ['Desarrollo', 'Construimos la solución y revisamos los avances contigo.'],
  ['Implementación', 'Probamos el sistema, lo ponemos en marcha y capacitamos al equipo.'],
  ['Evolución', 'Realizamos el mantenimiento y las mejoras acordadas.'],
];

const capabilities = [
  ['WindowIcon', 'Desarrollo frontend'],
  ['CommandLineIcon', 'Desarrollo backend'],
  ['DevicePhoneMobileIcon', 'Aplicaciones móviles y PWA'],
  ['CircleStackIcon', 'Bases de datos'],
  ['CodeBracketSquareIcon', 'Integración mediante APIs'],
  ['CloudIcon', 'Arquitecturas cloud'],
];

export default function Solutions() {
  return (
    <>
      <section id="soluciones" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6">
        <h2 className="text-section-title">Nuestras soluciones</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`grid ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#19192B] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#E4FF40]">
              Nuestro enfoque
            </p>
            <h2 className="text-section-title text-balance">
              Tecnología diseñada alrededor de tu negocio.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-200">
              Antes de escribir código, recorremos un proceso con quienes lo ejecutan. Revisamos
              dónde se repiten datos, qué decisiones se retrasan y qué herramientas conviene
              conservar. Contigo definimos qué resolver primero.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 font-semibold">
                <Icon name="CheckCircleIcon" size={22} className="shrink-0 text-[#E4FF40]" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-section-title">Soluciones para diferentes industrias.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(([icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-border bg-white p-5">
              <Icon name={icon} className="mb-4 text-primary" size={26} />
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-section-title text-balance">
            Así transformamos tu idea en una solución.
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3 xl:grid-cols-6">
            {stages.map(([title, detail], index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] items-start gap-x-4 md:block">
                <div className="row-span-2 flex items-center gap-2 md:mb-5">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-[#E4FF40] font-extrabold text-primary"
                  >
                    {index + 1}
                  </span>
                  {index < stages.length - 1 && (
                    <span className="hidden h-px flex-1 bg-slate-300 xl:block" />
                  )}
                </div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-section-title">Capacidades tecnológicas</h2>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(([icon, label]) => (
            <li
              key={label}
              className="flex items-center gap-4 border-b border-border py-5 font-semibold"
            >
              <Icon name={icon} className="text-primary" /> {label}
            </li>
          ))}
        </ul>
      </section>

      <section id="diagnostico" className="scroll-mt-28 bg-[#19192B]">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-section-title text-balance text-white">
              ¿Tienes un proceso que necesita modernizarse?
            </h2>
            <p className="mt-5 leading-relaxed text-slate-200">
              Cuéntanos cómo funciona tu negocio y descubre qué soluciones tecnológicas podemos
              desarrollar para ayudarte a optimizar tus operaciones.
            </p>
          </div>
          <DiagnosticForm
            sectors={industries.map(([, title]) => title)}
            services={services.map(({ title }) => title)}
          />
        </div>
      </section>
    </>
  );
}
