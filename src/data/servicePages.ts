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
  image: { src: string; alt: string; width: number; height: number };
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
      width: 900,
      height: 600,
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
      width: 1000,
      height: 666,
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
      width: 2000,
      height: 2000,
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
