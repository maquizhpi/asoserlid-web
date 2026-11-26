// Páginas públicas de servicio indexables (/servicios/[slug]).
// Solo incluir afirmaciones con respaldo vigente: sin precios, certificaciones,
// disponibilidad 24/7 ni referencias de clientes salvo que estén confirmadas.

export type ServicePage = {
  slug: string;
  /** Texto corto usado en accesos de la portada y enlaces internos. */
  shortLabel: string;
  /** Nombre del servicio que se precarga en el formulario. */
  formService: string;
  /** Palabras (sin tildes, en minúsculas) para asociar la tarjeta de servicio con esta página. */
  cardKeywords: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: { src: string; alt: string };
  /** Se muestra como acceso destacado en la portada. */
  featured?: boolean;
  includesTitle: string;
  includes: string[];
  includesNote: string;
  audienceTitle: string;
  audience: string[];
  extraSections: { title: string; paragraphs: string[] }[];
  quoteTitle: string;
  quoteData: string[];
  whatsappMessage: string;
  ctaLabel: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "limpieza-de-casas-ambato",
    featured: true,
    shortLabel: "Limpieza de casas y departamentos",
    formService: "Limpieza de casas y departamentos",
    cardKeywords: ["hogar", "casa", "departamento", "vivienda"],
    seoTitle: "Limpieza de casas y departamentos en Ambato | ASOSERLID",
    metaDescription:
      "Limpieza de casas y departamentos en Ambato: pisos, baños, cocina, camas y retiro de basura. Indica sector, dormitorios, baños y fecha para cotizar por WhatsApp.",
    h1: "Limpieza de casas y departamentos en Ambato",
    intro:
      "Atendemos casas y departamentos en Ambato con personal capacitado de ASOSERLID. Cada vivienda es distinta, por eso un técnico visita el espacio y, con lo que necesitas, define contigo el alcance y la cotización.",
    image: {
      src: "/hogar1.jpg",
      alt: "Personal de limpieza con guantes limpiando una mesa y trapeando el piso de una sala",
    },
    includesTitle: "Qué incluye la limpieza de tu casa",
    includes: [
      "Barrido y trapeado de pisos en las áreas acordadas.",
      "Limpieza y desinfección de baños: inodoro, lavabo, ducha y superficies.",
      "Limpieza básica de cocina: mesones, fregadero y superficies externas.",
      "Tendido de camas.",
      "Retiro de basura de las áreas atendidas.",
    ],
    includesNote:
      "Estas son tareas de referencia. El alcance final, la duración y el valor se definen después de la visita técnica, según el estado y las características de la vivienda.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Familias que necesitan apoyo con la limpieza de su casa.",
      "Personas que viven en departamentos y buscan una limpieza ordenada por áreas.",
      "Propietarios que preparan una vivienda antes de habitarla o entregarla.",
    ],
    extraSections: [],
    quoteTitle: "Datos para cotizar la limpieza de tu casa",
    quoteData: [
      "Sector de Ambato donde está la vivienda.",
      "Número de dormitorios y de baños.",
      "Fecha deseada para el servicio.",
      "Si necesitas algo adicional a lo que incluye el servicio.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de limpieza de casa o departamento en Ambato. Sector: ___. Dormitorios: ___. Baños: ___. Fecha deseada: ___.",
    ctaLabel: "Cotizar limpieza de casa por WhatsApp",
  },
  {
    slug: "limpieza-de-oficinas-ambato",
    featured: true,
    shortLabel: "Limpieza de oficinas y edificios",
    formService: "Limpieza de oficinas y edificios",
    cardKeywords: ["oficina", "edificio"],
    seoTitle: "Limpieza de oficinas y edificios en Ambato | ASOSERLID",
    metaDescription:
      "Limpieza de oficinas y edificios en Ambato: pisos, escritorios, baños y áreas comunes, con servicio recurrente. Cotiza indicando superficie, horario y frecuencia.",
    h1: "Limpieza de oficinas y edificios en Ambato",
    intro:
      "Mantenemos oficinas, edificios administrativos y áreas comunes de empresas e instituciones en Ambato. Organizamos el servicio en los horarios que no interrumpen tu operación y con la frecuencia que requiere el espacio.",
    image: {
      src: "/oficina2.jpg",
      alt: "Equipo de limpieza aspirando el piso y limpiando ventanas y escritorios de una oficina",
    },
    includesTitle: "Qué incluye la limpieza de oficinas",
    includes: [
      "Barrido, aspirado y trapeado de pisos.",
      "Limpieza de escritorios, mobiliario y superficies de trabajo.",
      "Limpieza y desinfección de baños.",
      "Áreas comunes: recepción, pasillos, salas de reunión y escaleras, según corresponda.",
      "Retiro de basura y reposición de insumos cuando se acuerde.",
    ],
    includesNote:
      "El servicio puede ser recurrente o puntual. El alcance, la frecuencia y el valor se definen después de la visita técnica, según el espacio y la operación de tu empresa.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Empresas y oficinas privadas.",
      "Administradores de edificios y áreas comunes.",
      "Instituciones públicas y entidades con atención al público.",
    ],
    extraSections: [],
    quoteTitle: "Datos para cotizar la limpieza de tu oficina",
    quoteData: [
      "Ubicación del inmueble en Ambato.",
      "Superficie aproximada en metros cuadrados.",
      "Horarios en los que se puede realizar la limpieza.",
      "Frecuencia deseada: diaria, varias veces por semana, semanal o puntual.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de limpieza de oficinas en Ambato. Ubicación: ___. Superficie aproximada: ___ m2. Horario: ___. Frecuencia: ___.",
    ctaLabel: "Cotizar limpieza de oficinas por WhatsApp",
  },
  {
    slug: "limpieza-hospitalaria-ambato",
    featured: true,
    shortLabel: "Limpieza hospitalaria",
    formService: "Limpieza hospitalaria",
    cardKeywords: ["hospital", "clinica", "salud"],
    seoTitle: "Limpieza hospitalaria en Ambato | ASOSERLID",
    metaDescription:
      "Limpieza y desinfección hospitalaria en Ambato para hospitales, clínicas y centros de salud. Propuesta según áreas, horarios, frecuencia y protocolos del establecimiento.",
    h1: "Limpieza hospitalaria en Ambato",
    intro:
      "Brindamos limpieza y desinfección para hospitales, clínicas y centros de salud en Ambato. Esta página está dirigida a responsables de contratación, administración y servicios generales que necesitan una propuesta ajustada a su establecimiento.",
    image: {
      src: "/hospital.jpg",
      alt: "Operaria de ASOSERLID con careta, mascarilla y guantes limpiando el piso de una sala de hemodiálisis",
    },
    includesTitle: "Cómo trabajamos en establecimientos de salud",
    includes: [
      "Planificación por zonas y niveles de riesgo, con rutas de limpio a sucio.",
      "Equipos e insumos asignados por área.",
      "Registro de frecuencias y supervisión con lista de verificación.",
      "Personal con equipo de protección personal y capacitación en limpieza hospitalaria, bioseguridad y manejo de desechos.",
    ],
    includesNote:
      "No aplicamos un paquete fijo: la propuesta se define tras la visita técnica, según las áreas, horarios, frecuencia y protocolos de cada establecimiento.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Responsables de contratación y compras de hospitales y clínicas.",
      "Administradores y jefaturas de servicios generales.",
      "Comités o responsables de bioseguridad y control de infecciones.",
    ],
    extraSections: [
      {
        title: "Cómo se define la propuesta",
        paragraphs: [
          "Revisamos con su equipo las áreas a intervenir (hospitalización, consulta externa, emergencia, áreas críticas, administrativas y comunes), los turnos y horarios de atención y la frecuencia de limpieza para cada zona.",
          "Un técnico visita el establecimiento para revisar las áreas y alinear los procedimientos con sus protocolos y normas internas. Con esa información preparamos la propuesta con personal, frecuencias, insumos y supervisión.",
        ],
      },
    ],
    quoteTitle: "Datos para solicitar una propuesta",
    quoteData: [
      "Nombre y tipo de establecimiento (hospital, clínica, centro de salud).",
      "Áreas a intervenir y superficie aproximada.",
      "Horarios y turnos en los que se requiere el servicio.",
      "Frecuencia por área y protocolos internos que debamos cumplir.",
      "Fecha estimada de inicio.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una propuesta de limpieza hospitalaria en Ambato. Establecimiento: ___. Áreas a intervenir: ___. Horarios y frecuencia: ___.",
    ctaLabel: "Solicitar propuesta por WhatsApp",
  },
  {
    slug: "limpieza-especializada-ambato",
    shortLabel: "Limpieza especializada",
    formService: "Limpieza especializada",
    cardKeywords: ["especializada", "industrial", "post-obra", "postobra"],
    seoTitle: "Limpieza especializada e industrial en Ambato | ASOSERLID",
    metaDescription:
      "Limpieza especializada en Ambato para industrias, plantas de producción, post-obra y zonas de difícil acceso. El alcance se define tras una visita técnica.",
    h1: "Limpieza especializada e industrial en Ambato",
    intro:
      "Atendemos espacios que necesitan procedimientos específicos en Ambato: industrias, plantas de producción, obras recién terminadas y zonas de difícil acceso. Un técnico visita el lugar, evalúa sus riesgos y define el procedimiento y la cotización.",
    image: {
      src: "/work3.jpg",
      alt: "Personal de ASOSERLID trapeando un pasillo junto a un letrero de piso mojado",
    },
    includesTitle: "Qué incluye la limpieza especializada",
    includes: [
      "Limpieza post-obra: retiro de polvo, residuos de construcción y restos de pintura o cemento en superficies.",
      "Limpieza de áreas industriales y plantas de producción.",
      "Trabajos en altura y en espacios de difícil acceso, con personal capacitado y equipo de protección.",
      "Uso de químicos y equipos según su ficha técnica y las condiciones del espacio.",
    ],
    includesNote:
      "Cada trabajo es distinto. El procedimiento, el personal, los equipos y el valor se definen después de la visita técnica, según el tipo de espacio y sus riesgos.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Industrias y plantas de producción.",
      "Constructoras y propietarios que entregan una obra terminada.",
      "Empresas con áreas en altura o de difícil acceso.",
    ],
    extraSections: [
      {
        title: "Seguridad en el trabajo",
        paragraphs: [
          "Antes de empezar revisamos con su equipo las normas de seguridad del lugar, los accesos y los horarios permitidos. Nuestro personal trabaja con equipo de protección personal y recibe capacitación en trabajos en alturas y manejo de químicos.",
        ],
      },
    ],
    quoteTitle: "Datos para cotizar la limpieza especializada",
    quoteData: [
      "Tipo de espacio: planta industrial, obra terminada, bodega u otro.",
      "Ubicación en Ambato y superficie aproximada.",
      "Si hay trabajos en altura o zonas de difícil acceso.",
      "Fecha y horarios disponibles para el trabajo.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de limpieza especializada en Ambato. Tipo de espacio: ___. Ubicación: ___. Superficie aproximada: ___ m2.",
    ctaLabel: "Cotizar limpieza especializada por WhatsApp",
  },
  {
    slug: "sanitizacion-de-ambientes-ambato",
    shortLabel: "Sanitización de ambientes",
    formService: "Sanitización de ambientes",
    cardKeywords: ["sanitizacion"],
    seoTitle: "Sanitización y desinfección de ambientes en Ambato | ASOSERLID",
    metaDescription:
      "Sanitización de ambientes en Ambato para viviendas, oficinas, comercios e instituciones, con nebulización y desinfección de superficies. Cotiza tras una visita técnica.",
    h1: "Sanitización de ambientes en Ambato",
    intro:
      "Desinfectamos viviendas, oficinas, comercios e instituciones en Ambato para reducir virus, bacterias y hongos en ambientes y superficies. Un técnico revisa el espacio y define el método de aplicación y la cotización.",
    image: {
      src: "/fumigacion.webp",
      alt: "Técnico con traje y equipo de protección aplicando nebulización en el exterior de una vivienda",
    },
    includesTitle: "Qué incluye la sanitización",
    includes: [
      "Nebulización en frío (ULV) de ambientes cerrados.",
      "Pulverización y desinfección de superficies de contacto frecuente.",
      "Productos desinfectantes aprobados, aplicados según su ficha técnica.",
      "Reporte de la aplicación realizada.",
    ],
    includesNote:
      "El método, los productos y la frecuencia se eligen según el nivel de riesgo y el uso del espacio. El alcance y el valor se definen después de la visita técnica.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Familias que quieren desinfectar su vivienda.",
      "Oficinas, comercios y locales con atención al público.",
      "Instituciones educativas, públicas y de salud.",
    ],
    extraSections: [
      {
        title: "Antes y después de la aplicación",
        paragraphs: [
          "Te indicamos cómo preparar el espacio y cuánto tiempo esperar antes de volver a usarlo. Así la desinfección es segura para las personas y efectiva en el ambiente.",
        ],
      },
    ],
    quoteTitle: "Datos para cotizar la sanitización",
    quoteData: [
      "Tipo de espacio: vivienda, oficina, comercio o institución.",
      "Sector de Ambato y superficie aproximada.",
      "Motivo de la sanitización: preventiva, por un caso de contagio u otro.",
      "Fecha y horario deseados.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de sanitización de ambientes en Ambato. Tipo de espacio: ___. Sector: ___. Superficie aproximada: ___ m2.",
    ctaLabel: "Cotizar sanitización por WhatsApp",
  },
  {
    slug: "limpieza-de-centros-comerciales-ambato",
    shortLabel: "Limpieza de centros comerciales y retail",
    formService: "Limpieza de centros comerciales y retail",
    cardKeywords: ["comercial", "retail", "tienda"],
    seoTitle: "Limpieza de centros comerciales y tiendas en Ambato | ASOSERLID",
    metaDescription:
      "Limpieza de centros comerciales, tiendas y locales en Ambato: pasillos, vitrinas, baños y patios de comidas, en horario diurno o nocturno. Cotiza tras una visita técnica.",
    h1: "Limpieza de centros comerciales y retail en Ambato",
    intro:
      "Mantenemos centros comerciales, tiendas y locales de Ambato con mucha afluencia de personas. Nos adaptamos a sus horarios de atención para que los clientes encuentren siempre un espacio limpio. Un técnico visita el lugar y define el plan y la cotización.",
    image: {
      src: "/retail3.jpg",
      alt: "Operaria conduciendo una fregadora de pisos en el pasillo de un centro comercial",
    },
    includesTitle: "Qué incluye la limpieza de centros comerciales",
    includes: [
      "Limpieza de pasillos, áreas comunes y accesos.",
      "Vitrinas, cristales y superficies de exhibición accesibles.",
      "Limpieza y desinfección continua de baños.",
      "Patios de comidas y zonas de alimentación.",
      "Uso de maquinaria para el cuidado de pisos en áreas amplias.",
    ],
    includesNote:
      "Trabajamos en horario diurno, nocturno o mixto según la operación del local. El personal, los turnos y el valor se definen después de la visita técnica.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Administraciones de centros comerciales.",
      "Cadenas de tiendas, supermercados y locales comerciales.",
      "Negocios con alta afluencia de público.",
    ],
    extraSections: [],
    quoteTitle: "Datos para cotizar la limpieza de tu local",
    quoteData: [
      "Tipo de establecimiento y ubicación en Ambato.",
      "Superficie aproximada y número de baños.",
      "Horario de atención al público y horarios disponibles para limpiar.",
      "Frecuencia o turnos que necesitas cubrir.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de limpieza para un centro comercial o local en Ambato. Tipo de establecimiento: ___. Superficie aproximada: ___ m2. Horario: ___.",
    ctaLabel: "Cotizar limpieza comercial por WhatsApp",
  },
  {
    slug: "mantenimiento-de-areas-verdes-ambato",
    shortLabel: "Mantenimiento de áreas verdes",
    formService: "Limpieza y mantenimiento de áreas verdes",
    cardKeywords: ["areas verdes", "jardin", "jardineria"],
    seoTitle: "Mantenimiento de jardines y áreas verdes en Ambato | ASOSERLID",
    metaDescription:
      "Mantenimiento de jardines y áreas verdes en Ambato: poda, riego, fertilización, control fitosanitario y limpieza perimetral. Cotiza tras una visita técnica.",
    h1: "Mantenimiento de áreas verdes y jardines en Ambato",
    intro:
      "Cuidamos jardines y áreas verdes de viviendas, conjuntos, empresas e instituciones en Ambato, con prácticas seguras y respetuosas con el ambiente. Un técnico visita el lugar y define el plan de mantenimiento y la cotización.",
    image: {
      src: "/jardin3.jpg",
      alt: "Área verde con césped cortado, arbustos podados y juegos infantiles de madera",
    },
    includesTitle: "Qué incluye el mantenimiento de áreas verdes",
    includes: [
      "Corte de césped y poda de arbustos y plantas.",
      "Riego de jardines y áreas verdes.",
      "Fertilización y control fitosanitario.",
      "Limpieza perimetral y retiro de residuos verdes.",
      "Renovación de áreas verdes, según lo acordado.",
    ],
    includesNote:
      "El mantenimiento puede ser periódico o puntual. Las tareas, la frecuencia y el valor se definen después de la visita técnica, según el tamaño y el estado del área.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Viviendas con jardín y conjuntos residenciales.",
      "Empresas e instituciones con áreas verdes.",
      "Escuelas, parques y espacios recreativos.",
    ],
    extraSections: [],
    quoteTitle: "Datos para cotizar el mantenimiento",
    quoteData: [
      "Ubicación del área verde en Ambato.",
      "Superficie aproximada del área verde.",
      "Tareas que necesitas: corte, poda, riego, fertilización u otras.",
      "Frecuencia deseada: semanal, quincenal, mensual o puntual.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de mantenimiento de áreas verdes en Ambato. Ubicación: ___. Superficie aproximada: ___ m2. Frecuencia: ___.",
    ctaLabel: "Cotizar mantenimiento por WhatsApp",
  },
  {
    slug: "fumigacion-y-control-de-plagas-ambato",
    shortLabel: "Fumigación y control de plagas",
    formService: "Fumigación, desinfección y desratización",
    cardKeywords: ["fumigacion", "desratizacion", "plaga"],
    seoTitle: "Fumigación y control de plagas en Ambato | ASOSERLID",
    metaDescription:
      "Fumigación, desinfección y desratización en Ambato para viviendas, negocios e instituciones. Inspección, plan de control y seguimiento definidos tras una visita técnica.",
    h1: "Fumigación, desinfección y desratización en Ambato",
    intro:
      "Controlamos insectos, roedores y otras plagas en viviendas, negocios e instituciones de Ambato. Un técnico inspecciona el lugar, identifica la plaga y propone el tratamiento y la cotización.",
    image: {
      src: "/fumigar.jpg",
      alt: "Técnico con casco, mascarilla y traje de protección fumigando las plantas de un jardín",
    },
    includesTitle: "Cómo trabajamos el control de plagas",
    includes: [
      "Inspección y diagnóstico del tipo de plaga y de las zonas afectadas.",
      "Plan de control con manejo integrado de plagas.",
      "Aplicación de productos autorizados según su ficha técnica.",
      "Desratización con ubicación y revisión de cebos.",
      "Seguimiento para comprobar el resultado del tratamiento.",
    ],
    includesNote:
      "El tratamiento depende de la plaga, del nivel de infestación y del uso del espacio. El plan, la frecuencia y el valor se definen después de la inspección.",
    audienceTitle: "Para quién es este servicio",
    audience: [
      "Viviendas y conjuntos residenciales.",
      "Restaurantes, bodegas y negocios de alimentos.",
      "Empresas, instituciones y establecimientos de salud.",
    ],
    extraSections: [
      {
        title: "Antes y después del tratamiento",
        paragraphs: [
          "Te indicamos cómo preparar el lugar, qué cuidados tener con personas, mascotas y alimentos, y cuánto tiempo esperar antes de volver a usar el espacio.",
        ],
      },
    ],
    quoteTitle: "Datos para cotizar la fumigación",
    quoteData: [
      "Tipo de plaga: insectos, roedores u otra.",
      "Tipo de espacio y sector de Ambato.",
      "Superficie aproximada.",
      "Fecha y horario deseados.",
    ],
    whatsappMessage:
      "Hola ASOSERLID, necesito una cotización de fumigación o control de plagas en Ambato. Tipo de plaga: ___. Tipo de espacio: ___. Sector: ___.",
    ctaLabel: "Cotizar fumigación por WhatsApp",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Devuelve la página pública asociada al nombre de una tarjeta de servicio, si existe. */
export function findServicePageForName(name: string) {
  const text = normalize(name);
  return servicePages.find((page) => page.cardKeywords.some((keyword) => text.includes(keyword)));
}

export function servicePath(slug: string) {
  return `/servicios/${slug}`;
}
