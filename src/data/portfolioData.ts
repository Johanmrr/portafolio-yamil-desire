export interface PortfolioPiece {
  id: string
  brandId: string
  brandName: string
  title: string
  subtitle: string
  image: string
  format: string
  category: string
  objective: string
  slideLabel?: string
}

export interface BrandCase {
  id: string
  name: string
  tagline: string
  category: string
  accent: string
  handle: string
  location: string
  brief: string
  strategyPoints: string[]
  instagramCaption: string
  hashtags: string
  likes: string
  pieces: PortfolioPiece[]
}

export interface ToolItem {
  code: string
  name: string
  area: string
  accent: string
}

export interface ServiceItem {
  number: string
  title: string
  description: string
  deliverables: string[]
}

export interface ProcessStep {
  step: string
  title: string
  description: string
  deliverable: string
}

export const PROFILE = {
  name: 'Yamil Desire Avila',
  shortName: 'Yamil Avila',
  monogram: 'YD',
  role: 'Diseño Gráfico & Ilustración',
  heroHeadline: 'Diseño visual e ilustración que hacen destacar tu marca',
  heroSubtitle:
    'Estudiante de Multimedia en el ITLA. Transformo ideas en piezas gráficas creativas, identidades visuales y contenido estratégico para redes sociales.',
  career: 'Multimedia',
  institution: 'Instituto Tecnológico de Las Américas (ITLA)',
  country: 'República Dominicana',
  portrait: './hero-portrait.webp',
  cvUrl: './CV-Yamil-Desire-Avila.pdf',
  cvFilename: 'CV-Yamil-Desire-Avila.pdf',
  focus:
    'Enfocado en el diseño gráfico y la ilustración digital, creando soluciones visuales atractivas y funcionales para marcas, emprendimientos y proyectos creativos.',
  bio: 'Soy estudiante de Multimedia, con un fuerte interés en la ilustración digital y la comunicación visual. Me apasiona transformar ideas en piezas gráficas creativas mediante el uso de herramientas digitales, desarrollando ilustraciones, identidades visuales y contenido estratégico para marcas y proyectos que buscan destacar visualmente.',
  experience: [
    'Creación de contenido visual para redes sociales.',
    'Diseño de publicaciones promocionales.',
    'Desarrollo de identidad visual para marcas.',
    'Ilustraciones digitales para proyectos personales y comerciales.',
    'Dirección visual de contenido creativo.',
  ],
  contact: {
    instagramHandle: '@Llimay_ydah',
    instagramUrl: 'https://instagram.com/Llimay_ydah',
    whatsappDisplay: '+1 849-206-2881',
    whatsappNumber: '18492062881',
    whatsappUrl: 'https://wa.me/18492062881',
    email: 'yamildesire@gmail.com',
  },
}

export const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
]

export const TOOLS: ToolItem[] = [
  { code: 'Ai', name: 'Adobe Illustrator', area: 'Identidad & Vector', accent: '#FF9A00' },
  { code: 'Ps', name: 'Adobe Photoshop', area: 'Composición & Retoque', accent: '#31A8FF' },
  { code: 'Id', name: 'Adobe InDesign', area: 'Diseño Editorial', accent: '#FF3366' },
  { code: 'Pr', name: 'Procreate', area: 'Ilustración Digital', accent: '#A855F7' },
  { code: 'Fg', name: 'Figma', area: 'Diseño Digital & UI', accent: '#0ACF83' },
  { code: 'Cc', name: 'CapCut', area: 'Edición de Video & Reels', accent: '#14B8A6' },
  { code: 'Cv', name: 'Canva', area: 'Contenido Ágil Social', accent: '#00C4CC' },
]

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Contenido Visual para Redes Sociales',
    description:
      'Diseño de posts, carruseles narrativos y piezas pensadas para captar atención en los primeros segundos y generar interacción orgánica.',
    deliverables: ['Posts 4:5 para Feed', 'Carruseles educativos y de valor', 'Historias y portadas'],
  },
  {
    number: '02',
    title: 'Publicaciones Promocionales & Campañas',
    description:
      'Piezas orientadas a conversión que comunican beneficios con jerarquía clara, mockups limpios y llamados a la acción efectivos.',
    deliverables: ['Flyers digitales', 'Campañas de producto', 'Anuncios promocionales'],
  },
  {
    number: '03',
    title: 'Identidad Visual para Marcas',
    description:
      'Construcción de sistemas visuales coherentes que hacen reconocible a un emprendimiento o marca en todos sus puntos de contacto.',
    deliverables: ['Paleta y tipografía', 'Aplicaciones gráficas', 'Guía visual para redes'],
  },
  {
    number: '04',
    title: 'Ilustración Digital & Dirección Visual',
    description:
      'Ilustraciones personalizadas y dirección estética para proyectos comerciales y personales que buscan una voz gráfica propia.',
    deliverables: ['Ilustración en Procreate', 'Dirección de arte', 'Edición de piezas cortas'],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Descubrimiento',
    description:
      'Analizo la personalidad de la marca, su público objetivo y qué mensaje necesita destacar en su mercado.',
    deliverable: 'Brief & objetivos claros',
  },
  {
    step: '02',
    title: 'Dirección Creativa',
    description:
      'Defino la composición, la paleta cromática, el tono de comunicación y los ganchos visuales antes de diseñar.',
    deliverable: 'Moodboard & línea visual',
  },
  {
    step: '03',
    title: 'Diseño e Ilustración',
    description:
      'Desarrollo cada pieza con equilibrio tipográfico, limpieza visual y adaptación perfecta a formatos móviles 4:5.',
    deliverable: 'Piezas 4:5 & ilustraciones',
  },
  {
    step: '04',
    title: 'Entrega & Pulido',
    description:
      'Reviso detalles de legibilidad, contraste y consistencia para entregar archivos listos para publicar y escalar.',
    deliverable: 'Archivos listos para publicar',
  },
]

export const BRAND_CASES: BrandCase[] = [
  {
    id: 'speakhsk',
    name: 'SpeakHSK',
    tagline: 'Campaña digital para app de práctica oral en chino mandarín',
    category: 'Campaña de Producto',
    accent: '#D12424',
    handle: 'speakhsk',
    location: 'App & Educación Digital',
    brief:
      'Serie promocional de 6 piezas enfocadas en transformar el aprendizaje del chino mandarín en una propuesta visual cercana, combinando mockups reales de la app, personajes 3D y beneficios claros de pronunciación.',
    strategyPoints: [
      'Jerarquía tipográfica de alto contraste en rojo y negro para guiar la lectura.',
      'Integración de interfaz real (ondas de voz, porcentaje de acierto y tarjetas) como prueba de producto.',
      'Cierre orientado a guardado de carrusel y tráfico directo a speakhsk.com.',
    ],
    instagramCaption:
      'El chino no solo se estudia, también se habla. Practica pronunciación con feedback al instante y convierte cada minuto en fluidez real.',
    hashtags: '#SpeakHSK #AprenderChino #HSK #ContenidoDigital #DiseñoDeProducto',
    likes: '348',
    pieces: [
      {
        id: 'speakhsk-1',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: 'Habla y recibe feedback al instante',
        subtitle: 'Demostración visual de detección de voz',
        image: './portfolio/speakhsk-1.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Mostrar de forma inmediata cómo la app evalúa la pronunciación y corrige tonos.',
        slideLabel: 'Pieza 01 / 06',
      },
      {
        id: 'speakhsk-2',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: 'El chino no solo se estudia, también se habla',
        subtitle: 'Hero de campaña con fotografía y UI HSK 3',
        image: './portfolio/speakhsk-2.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Conectar emocionalmente mediante fotografía humana combinada con tarjetas de práctica oral.',
        slideLabel: 'Pieza 02 / 06',
      },
      {
        id: 'speakhsk-3',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: '¿Estudias chino, pero te cuesta hablarlo?',
        subtitle: 'Hook de dolor del usuario con ilustración 3D',
        image: './portfolio/speakhsk-3.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Captar atención con una pregunta directa y presentar la solución de práctica oral.',
        slideLabel: 'Pieza 03 / 06',
      },
      {
        id: 'speakhsk-4',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: 'Tu próxima conversación empieza aquí',
        subtitle: 'Pieza de conversión directa a web',
        image: './portfolio/speakhsk-4.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Dirigir tráfico a speakhsk.com reforzando compatibilidad en móvil, tableta y computadora.',
        slideLabel: 'Pieza 04 / 06',
      },
      {
        id: 'speakhsk-5',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: 'Empieza a practicar con SpeakHSK',
        subtitle: 'Cierre de carrusel orientado a guardados',
        image: './portfolio/speakhsk-5.webp',
        format: 'Carrusel 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Aumentar retención con métricas de progreso visual y llamado explícito a guardar el carrusel.',
        slideLabel: 'Pieza 05 / 06',
      },
      {
        id: 'speakhsk-6',
        brandId: 'speakhsk',
        brandName: 'SpeakHSK',
        title: 'Dale más espacio al chino en tu día',
        subtitle: 'Tarjetas de repetición espaciada y video',
        image: './portfolio/speakhsk-6.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Campaña de Producto',
        objective: 'Destacar la inmersión cotidiana con flashcards y práctica auditiva audiovisual.',
        slideLabel: 'Pieza 06 / 06',
      },
    ],
  },
  {
    id: 'shi',
    name: 'SHI English Academy',
    tagline: 'Carruseles de humor y educación interactiva con mascota 3D',
    category: 'Educación & Engagement',
    accent: '#FF5A1F',
    handle: 'shienglishacademy',
    location: 'Academia de Inglés',
    brief:
      'Dos mini-carruseles diseñados para maximizar alcance orgánico y comentarios: el primero usa humor cercano con gancho de intriga, y el segundo propone una pregunta práctica de inglés cotidiano.',
    strategyPoints: [
      'Uso consistente de mascota 3D carismática para fortalecer recordación de marca.',
      'Estructura de 2 slides: gancho visual en el primero y remate o pregunta interactiva en el segundo.',
      'Paleta vibrante (naranja, verde y azul marino) alineada a la identidad joven de la academia.',
    ],
    instagramCaption:
      'Desliza para descubrir la respuesta. En SHI aprender inglés es práctico, divertido y directo al grano. ¿Tú cómo dirías "tomar café"? Te leemos en los comentarios.',
    hashtags: '#SHIEnglishAcademy #AprenderIngles #SocialMediaCreativo #CarruselInstagram',
    likes: '512',
    pieces: [
      {
        id: 'shi-humor-1',
        brandId: 'shi',
        brandName: 'SHI English Academy',
        title: 'Sinceramente hueles a...',
        subtitle: 'Carrusel de Humor — Slide 1 (Gancho)',
        image: './portfolio/shi-humor-1.webp',
        format: 'Carrusel 4:5 (1080 × 1350)',
        category: 'Educación & Engagement',
        objective: 'Detener el scroll con un titular inesperado y el primer plano expresivo de la mascota.',
        slideLabel: 'Humor · Slide 1/2',
      },
      {
        id: 'shi-humor-2',
        brandId: 'shi',
        brandName: 'SHI English Academy',
        title: '...Alguien que necesita aprender inglés',
        subtitle: 'Carrusel de Humor — Slide 2 (Remate)',
        image: './portfolio/shi-humor-2.webp',
        format: 'Carrusel 4:5 (1080 × 1350)',
        category: 'Educación & Engagement',
        objective: 'Cerrar la broma conectando con el servicio de la academia para incentivar compartidos.',
        slideLabel: 'Humor · Slide 2/2',
      },
      {
        id: 'shi-cafe-1',
        brandId: 'shi',
        brandName: 'SHI English Academy',
        title: 'Clase de inglés: Tomar café',
        subtitle: 'Carrusel Educativo — Slide 1 (Portada)',
        image: './portfolio/shi-cafe-1.webp',
        format: 'Carrusel 4:5 (1080 × 1350)',
        category: 'Educación & Engagement',
        objective: 'Presentar una micro-lección atractiva con estética collage y cinta adhesiva editorial.',
        slideLabel: 'Educativo · Slide 1/2',
      },
      {
        id: 'shi-cafe-2',
        brandId: 'shi',
        brandName: 'SHI English Academy',
        title: 'Having coffee or drinking coffee?',
        subtitle: 'Carrusel Educativo — Slide 2 (Interacción)',
        image: './portfolio/shi-cafe-2.webp',
        format: 'Carrusel 4:5 (1080 × 1350)',
        category: 'Educación & Engagement',
        objective: 'Detonar comentarios mediante una pregunta participativa con escena ilustrada.',
        slideLabel: 'Educativo · Slide 2/2',
      },
    ],
  },
  {
    id: 'gescore',
    name: 'Gescore',
    tagline: 'Comunicación visual corporativa B2B para plataforma ERP',
    category: 'Corporativo B2B',
    accent: '#2B59FF',
    handle: 'gescore.erp',
    location: 'Software de Gestión Empresarial',
    brief:
      'Piezas diseñadas con estética limpia y profesional para traducir funcionalidades complejas de inventario, cierres mensuales y reportes ejecutivos en beneficios fáciles de entender para gerentes y pymes.',
    strategyPoints: [
      'Paleta azul corporativo + blanco que proyecta confianza, orden y solidez tecnológica.',
      'Tarjetas flotantes de interfaz y gráficas simplificadas para mostrar valor en un vistazo.',
      'Composición balanceada con retratos corporativos que humanizan el software ERP.',
    ],
    instagramCaption:
      'Centraliza tu inventario, facturación y reportes en tiempo real. Toma decisiones más inteligentes con la visibilidad completa de Gescore.',
    hashtags: '#Gescore #SistemaERP #GestiónEmpresarial #DiseñoB2B',
    likes: '219',
    pieces: [
      {
        id: 'gescore-1',
        brandId: 'gescore',
        brandName: 'Gescore',
        title: 'Sistema ERP integral para tu empresa',
        subtitle: 'Gestión de inventario y transacciones en vivo',
        image: './portfolio/gescore-erp.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Corporativo B2B',
        objective: 'Resumir el control de stock, cierres y actividad del equipo con tarjetas claras de UI.',
        slideLabel: 'Pieza 01 / 02',
      },
      {
        id: 'gescore-2',
        brandId: 'gescore',
        brandName: 'Gescore',
        title: 'Toma decisiones más inteligentes',
        subtitle: 'Módulo de reportes y analítica ejecutiva',
        image: './portfolio/gescore-reportes.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Corporativo B2B',
        objective: 'Comunicar el valor estratégico de los reportes mediante gráficas limpias y liderazgo visual.',
        slideLabel: 'Pieza 02 / 02',
      },
    ],
  },
  {
    id: 'tcatalogo',
    name: 'TCatalogo',
    tagline: 'Diseño promocional enfocado en ventas por WhatsApp',
    category: 'Comercio Digital',
    accent: '#0FA958',
    handle: 'tcatalogo.rd',
    location: 'República Dominicana · USS',
    brief:
      'Pieza comercial de alto impacto creada para negocios gastronómicos y comercios locales, destacando la experiencia del menú digital y la simplicidad de recibir pedidos directo a WhatsApp.',
    strategyPoints: [
      'División diagonal verde/blanco que asocia de inmediato el producto con WhatsApp.',
      'Mockup de smartphone con fotografía apetitosa de platillos y precios locales en RD$.',
      'Lista rápida de 3 beneficios + bloque de cierre "Más ventas, más clientes".',
    ],
    instagramCaption:
      'Lleva tus platillos y productos al alcance de un clic. Con TCatalogo tus clientes ven el menú y hacen su pedido directo por WhatsApp.',
    hashtags: '#TCatalogo #MenúDigital #VentasPorWhatsApp #EmprendedoresRD',
    likes: '294',
    pieces: [
      {
        id: 'tcatalogo-1',
        brandId: 'tcatalogo',
        brandName: 'TCatalogo',
        title: 'Tu menú digital en WhatsApp',
        subtitle: 'Publicación promocional orientada a conversión',
        image: './portfolio/tcatalogo-menu.webp',
        format: 'Post 4:5 (1080 × 1350)',
        category: 'Comercio Digital',
        objective: 'Presentar la propuesta comercial de pedidos por WhatsApp de forma directa y atractiva.',
        slideLabel: 'Pieza 01 / 01',
      },
    ],
  },
]

export const ALL_PIECES: PortfolioPiece[] = BRAND_CASES.flatMap((brand) => brand.pieces)

export const MARQUEE_ITEMS_PRIMARY = [
  'DISEÑO GRÁFICO',
  'ILUSTRACIÓN DIGITAL',
  'REDES SOCIALES',
  'IDENTIDAD VISUAL',
  'DIRECCIÓN CREATIVA',
  'MULTIMEDIA ITLA',
]

export const MARQUEE_ITEMS_PORTFOLIO = [
  'PORTAFOLIO CREATIVO',
  'CAMPAÑAS VISUALES',
  'SOCIAL MEDIA',
  'CARRUSELES',
  'PUBLICACIONES PROMOCIONALES',
]
