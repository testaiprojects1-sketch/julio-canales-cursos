export type CourseFaq = {
  question: string;
  answer: string;
};

export type CourseBundle = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  priceClp: number;
  durationLabel: string;
  featured: boolean;
  highlights: string[];
  curriculum: string[];
  faq: CourseFaq[];
};

export const site = {
  brand: "Julio Canales",
  tagline: "Escuela online de tatuaje",
  heroEyebrow: "Únete a la",
  heroTitle: "Escuela online de tatuaje de Julio Canales",
  heroSub:
    "Bundles con método propio, práctica estructurada y compra directa por WhatsApp — sin pasarelas caras.",
  description:
    "Cursos online de tatuaje con Julio Canales. Realismo, Black & Grey y fundamentos. Compra por WhatsApp y paga a billetera o transferencia en Chile.",
  locale: "es-CL",
  trustLine: "Formación desde 2015 · Primera OTEC de tatuaje en Chile · 27 años de oficio",
  stats: [
    { value: "27", label: "años de oficio" },
    { value: "2015", label: "docencia formal" },
    { value: "3", label: "continentes" },
    { value: "B&G", label: "realismo · cover-up" },
  ],
  whatsapp: {
    /** Chile format without + or spaces. Replace with Julio's real number. */
    number: "56912345678",
    label: "Escribir por WhatsApp",
  },
  payment: {
    methodLabel: "Billetera electrónica / transferencia",
    note:
      "Julio te envía los datos de su billetera o transferencia por WhatsApp. Sin pasarelas ni comisiones extras de plataformas internacionales.",
  },
  socials: {
    instagram: "https://www.instagram.com/juliocanalestattoo/",
    youtube: "https://www.youtube.com/@juliocanalestattoo",
    studio: "https://juliocanalestattoo.com",
    academy: "https://juliocanalestattooacademy.com/",
  },
  youtube: {
    channelUrl: "https://www.youtube.com/@juliocanalestattoo",
    channelLabel: "Ver el canal",
    sectionTitle: "YouTube para artistas",
    sectionBody:
      "Contenido abierto para conocer el estilo, el método y la forma de enseñar de Julio — sin gatekeeping.",
    videos: [
      {
        id: "dQw4w9WgXcQ",
        title: "Técnica de trazos — reemplaza con video real",
        description: "Placeholder. Cambia el ID del video en src/content/site.ts.",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Práctica metódica — reemplaza con video real",
        description: "Placeholder. Cambia el ID del video en src/content/site.ts.",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Consejos del estudio — reemplaza con video real",
        description: "Placeholder. Cambia el ID del video en src/content/site.ts.",
      },
    ],
  },
  learnPillars: [
    {
      title: "Fundamentos del tatuaje",
      body: "Postura, presión, higiene y línea limpia. La base que hace la diferencia entre improvisar y trabajar como profesional.",
    },
    {
      title: "Técnica avanzada",
      body: "Black & Grey, contraste, sombreado y lectura de la pieza. Cómo llevar el resultado de bueno a consistente.",
    },
    {
      title: "Oficio y estudio",
      body: "Estándares de cabina, comunicación con el cliente y mentalidad de progreso — para crecer en el estudio, no solo en el papel.",
    },
  ],
  homeFaq: [
    {
      question: "¿Enseñas a tatuar en la cocina sin normas?",
      answer:
        "No. El foco es técnica seria, higiene y criterios de estudio. Julio forma artistas responsables, no atajos peligrosos.",
    },
    {
      question: "¿Cómo compro y pago?",
      answer:
        "Eliges el bundle, escribes por WhatsApp y Julio te envía los datos de su billetera o transferencia. Luego te entrega el acceso.",
    },
    {
      question: "¿Para quién son estos cursos?",
      answer:
        "Para principiantes que quieren bases sólidas y para tatuadores que buscan pulir Black & Grey / realismo con un método claro.",
    },
    {
      question: "¿Hay membresía o login?",
      answer:
        "En esta versión la compra es directa con Julio. Él te indica cómo recibirás el material después del pago.",
    },
  ],
  purchaseSteps: [
    {
      title: "Elige tu curso",
      body: "Revisa los bundles y decide cuál se adapta a tu nivel y objetivos.",
    },
    {
      title: "Escríbele por WhatsApp",
      body: "Usa el botón de cada curso. El mensaje ya viene con el nombre y el precio del bundle.",
    },
    {
      title: "Confirma y paga",
      body: "Julio te confirma la disponibilidad y te envía los datos de su billetera electrónica o transferencia.",
    },
    {
      title: "Recibe tu acceso",
      body: "Una vez acreditado el pago, Julio te envía los enlaces y materiales del curso.",
    },
  ],
} as const;

export const courses: CourseBundle[] = [
  {
    slug: "fundamentos-del-trazo",
    title: "Fundamentos del trazo",
    shortDescription:
      "Método estructurado para trazos más precisos y naturales, con práctica repetitiva y bases de neurociencia aplicada.",
    description:
      "Ideal si estás empezando o quieres corregir malos hábitos. Aprendes a estructurar la práctica, estabilizar la mano y construir líneas limpias con intención.",
    priceClp: 150000,
    durationLabel: "Ruta base",
    featured: true,
    highlights: [
      "Práctica metódica y repetitiva",
      "Principios de neurociencia aplicados al trazo",
      "Material descargable de ejercicios",
    ],
    curriculum: [
      "Calentamiento y postura",
      "Control de velocidad y presión",
      "Líneas rectas, curvas y transitions",
      "Rutina de práctica semanal",
      "Errores comunes y cómo corregirlos",
    ],
    faq: [
      {
        question: "¿Es para principiantes?",
        answer:
          "Sí. Está pensado para quien quiere asentar bases sólidas o resetear su técnica.",
      },
      {
        question: "¿Cómo recibo el contenido?",
        answer:
          "Después del pago por billetera o transferencia, Julio te envía los accesos por WhatsApp.",
      },
    ],
  },
  {
    slug: "pack-tecnica-avanzada",
    title: "Pack técnica avanzada",
    shortDescription:
      "Bundle para llevar tu línea, sombreado y ritmo de trabajo al siguiente nivel dentro del estudio.",
    description:
      "Para tatuadores con base que quieren refinar sombreado, contrastes y flujo de sesión. Incluye módulos enfocados en calidad de resultado y consistencia.",
    priceClp: 220000,
    durationLabel: "Nivel pro",
    featured: true,
    highlights: [
      "Sombreado y contraste",
      "Flujo de sesión real",
      "Checklist de calidad antes de entregar",
    ],
    curriculum: [
      "Lectura de la pieza y planificación",
      "Capas de negro y transición",
      "Texturas y profundidad",
      "Gestión del tiempo en máquina",
      "Casos prácticos y revisión de errores",
    ],
    faq: [
      {
        question: "¿Necesito experiencia previa?",
        answer:
          "Recomendado si ya tienes práctica con máquina y quieres pulir técnica, no empezar desde cero.",
      },
      {
        question: "¿Puedo pagar en cuotas?",
        answer:
          "Coordínalo directo con Julio por WhatsApp. Él indica las condiciones según tu caso.",
      },
    ],
  },
  {
    slug: "bundle-estudio-completo",
    title: "Bundle estudio completo",
    shortDescription:
      "El pack más completo: fundamentos, técnica avanzada y guía de profesionalización en el oficio.",
    description:
      "Pensado como ruta completa. Combina práctica técnica con criterios de estudio: presentación, estándares y mentalidad profesional.",
    priceClp: 320000,
    durationLabel: "Pack completo",
    featured: true,
    highlights: [
      "Fundamentos + avanzada",
      "Estándares de estudio",
      "Acompañamiento por WhatsApp post-compra",
    ],
    curriculum: [
      "Todo lo de Fundamentos del trazo",
      "Todo lo de Pack técnica avanzada",
      "Organización del espacio y higiene a alto nivel",
      "Comunicación con el cliente",
      "Plan de progreso de 90 días",
    ],
    faq: [
      {
        question: "¿Vale la pena vs comprar por separado?",
        answer:
          "Sí si quieres la ruta completa: sale más conveniente que sumar los módulos por separado.",
      },
      {
        question: "¿Cuánto tiempo tengo acceso?",
        answer:
          "Julio te confirma el formato de acceso al cerrar la compra por WhatsApp.",
      },
    ],
  },
];

export function formatClp(amount: number): string {
  return new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCourseBySlug(slug: string): CourseBundle | undefined {
  return courses.find((course) => course.slug === slug);
}

export function featuredCourses(): CourseBundle[] {
  return courses.filter((course) => course.featured);
}

export function whatsappHref(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsapp.number}?text=${text}`;
}

export function courseWhatsappMessage(course: CourseBundle): string {
  return `Hola Julio, me interesa el curso "${course.title}" (${formatClp(course.priceClp)}). ¿Me confirmas disponibilidad y cómo pagar por billetera o transferencia?`;
}

export function generalWhatsappMessage(): string {
  return "Hola Julio, quiero información sobre tus cursos online de tatuaje.";
}
