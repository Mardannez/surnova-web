export const store = {
  id: 'store',
  name: 'SURNOVA Store',
  href: '/catalog',
  summary: 'Computadoras, componentes y accesorios para trabajar, estudiar y jugar.',
  icon: 'ShoppingBagIcon',
} as const;

export const enterprise = [
  {
    id: 'solutions',
    name: 'SURNOVA Solutions',
    href: '/solutions',
    summary: 'Desarrollo de software',
    icon: 'CodeBracketIcon',
    title: 'Desarrollamos soluciones a la medida de tu negocio.',
    description:
      'Transformamos procesos empresariales en aplicaciones eficientes, seguras y escalables, desarrolladas según las necesidades de cada organización.',
    lines: null,
  },
  {
    id: 'business',
    name: 'SURNOVA Business',
    href: '/business',
    summary: 'Gestión empresarial',
    icon: 'ChartBarIcon',
    title: 'Digitaliza tu negocio. Potencia tus decisiones.',
    description:
      'Preparamos aplicaciones de gestión por suscripción (SaaS) para conectar las operaciones diarias con la información que necesitas para decidir.',
    lines: [
      [
        'CalculatorIcon',
        'Sistemas de punto de venta',
        'Registrar ventas, consultar existencias y hacer cierres de caja.',
      ],
      [
        'BuildingStorefrontIcon',
        'Gestión de restaurantes',
        'Coordinar las mesas, los pedidos y la cocina.',
      ],
      [
        'CalendarDaysIcon',
        'Agendamiento de citas',
        'Organizar horarios, reservas y recordatorios.',
      ],
      [
        'ChartPieIcon',
        'Business Intelligence',
        'Comparar ventas, costos y resultados por sucursal.',
      ],
      [
        'ClipboardDocumentListIcon',
        'Gestión de operaciones y órdenes de trabajo',
        'Asignar tareas y seguir cada orden hasta su cierre.',
      ],
    ],
  },
  {
    id: 'ai',
    name: 'SURNOVA AI',
    href: '/ai',
    summary: 'Inteligencia artificial',
    icon: 'SparklesIcon',
    title: 'Inteligencia artificial para negocios reales.',
    description:
      'Exploramos cómo automatizar tareas repetitivas y facilitar la consulta de información empresarial, con revisión humana en las decisiones importantes.',
    lines: [
      [
        'ChatBubbleLeftRightIcon',
        'Asistentes inteligentes de WhatsApp',
        'Responder preguntas frecuentes y derivar consultas al equipo adecuado.',
      ],
      [
        'DocumentChartBarIcon',
        'Generación automática de informes',
        'Preparar borradores de informes a partir de datos operativos.',
      ],
      [
        'DocumentMagnifyingGlassIcon',
        'Procesamiento inteligente de documentos',
        'Extraer y clasificar datos de facturas y solicitudes.',
      ],
      [
        'BookOpenIcon',
        'Asistentes de conocimiento empresarial',
        'Consultar manuales y procedimientos internos con referencias a las fuentes.',
      ],
      [
        'ArrowsRightLeftIcon',
        'Automatización de procesos comerciales',
        'Clasificar oportunidades y proponer próximos pasos de seguimiento.',
      ],
    ],
  },
  {
    id: 'services',
    name: 'SURNOVA Services',
    href: '/services',
    summary: 'Infraestructura y soporte',
    icon: 'ServerStackIcon',
    title: 'Tu infraestructura tecnológica, en buenas manos.',
    description:
      'Proyectamos servicios tecnológicos administrados para el soporte de equipos, la conectividad y la continuidad de las operaciones.',
    lines: [
      [
        'WrenchScrewdriverIcon',
        'Soporte tecnológico',
        'Atender incidencias y planificar el mantenimiento de equipos.',
      ],
      [
        'WifiIcon',
        'Redes e infraestructura',
        'Organizar la conectividad entre oficinas y sucursales.',
      ],
      ['CloudIcon', 'Servicios cloud', 'Administrar recursos y aplicaciones en la nube.'],
      [
        'ShieldCheckIcon',
        'Seguridad electrónica',
        'Planificar el control de acceso a instalaciones.',
      ],
      [
        'CircleStackIcon',
        'Continuidad tecnológica y respaldos',
        'Planificar copias de seguridad y pruebas de recuperación.',
      ],
    ],
  },
  {
    id: 'digital',
    name: 'SURNOVA Digital',
    href: '/digital',
    summary: 'Presencia digital',
    icon: 'GlobeAltIcon',
    title: 'Lleva tu negocio más allá de sus fronteras.',
    description:
      'Preparamos plataformas de presencia digital y comercio electrónico para que tus clientes puedan conocer tu oferta, consultar y comprar en línea.',
    lines: [
      [
        'WindowIcon',
        'Sitios web corporativos',
        'Presentar la empresa, su oferta y sus canales de contacto.',
      ],
      [
        'ShoppingCartIcon',
        'Tiendas virtuales',
        'Organizar el catálogo y gestionar pedidos en línea.',
      ],
      [
        'CursorArrowRaysIcon',
        'Landing pages',
        'Crear páginas para campañas y solicitudes de información.',
      ],
      [
        'MagnifyingGlassIcon',
        'Posicionamiento digital',
        'Facilitar que los buscadores encuentren los contenidos del negocio.',
      ],
      [
        'LinkIcon',
        'Integraciones comerciales digitales',
        'Conectar formularios y pedidos con sistemas comerciales.',
      ],
    ],
  },
] as const;

export const divisions = [store, ...enterprise];
export type EnterpriseDivision = (typeof enterprise)[number];
