/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, CompanyPartner, LinkedInTestimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'ai-dev',
    title: 'Carrera de Inteligencia Artificial',
    subtitle: 'Domina Python, Prompt Engineering, Agentes de IA y LLMs desde cero para liderar la revolución tecnológica.',
    category: 'ai',
    duration: '14 semanas',
    discount: 70,
    originalPrice: 19800,
    currentPrice: 5940,
    monthlyFee: 495,
    tag: 'NUEVO',
    rating: 4.9,
    studentsCount: 3120,
    syllabusSummary: [
      'Python para Ciencia de Datos y Machine Learning',
      'Configuración de Modelos de Lenguaje (OpenAI, Gemini, Anthropic)',
      'Diseño de Agentes Autónomos y Automatización de Procesos',
      'Integración de APIs y Despliegue de Chatbots en Producción'
    ],
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'fullstack-dev',
    title: 'Carrera de Desarrollo Full Stack',
    subtitle: 'Conviértete en desarrollador profesional aprendiendo React, Node.js, Express y bases de datos NoSQL/SQL.',
    category: 'programming',
    duration: '22 semanas',
    discount: 65,
    originalPrice: 24500,
    currentPrice: 8575,
    monthlyFee: 714,
    tag: 'MÁS VENDIDO',
    rating: 4.8,
    studentsCount: 15420,
    syllabusSummary: [
      'Git, HTML5, CSS3, Flexbox & CSS Grid',
      'JavaScript ES6+ moderno y consumo de APIs async/await',
      'Creación de interfaces dinámicas con React y Tailwind CSS',
      'Desarrollo Backend con Node.js, Express y MongoDB'
    ],
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ux-ui-advanced',
    title: 'Carrera de Diseño de Experiencia de Usuario (UX/UI)',
    subtitle: 'Aprende a investigar con usuarios, diseñar prototipos interactivos en Figma de alta fidelidad y diseñar sistemas de diseño.',
    category: 'design',
    duration: '16 semanas',
    discount: 60,
    originalPrice: 18500,
    currentPrice: 7400,
    monthlyFee: 616,
    tag: 'RECOMENDADO',
    rating: 4.8,
    studentsCount: 8940,
    syllabusSummary: [
      'UX Research, entrevistas con usuarios y empatía',
      'Arquitectura de Información, wireframing y heurística',
      'Figma avanzado: componentes, variables y auto-layout',
      'UI Design, maquetación adaptativa y portafolio profesional'
    ],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'digital-mkt',
    title: 'Carrera de Marketing Digital Avanzado',
    subtitle: 'Diseña estrategias efectivas de pauta publicitaria en Meta Ads, Google Ads, SEO, automatización de mails y analítica.',
    category: 'marketing',
    duration: '12 semanas',
    discount: 70,
    originalPrice: 15400,
    currentPrice: 4620,
    monthlyFee: 385,
    tag: 'POPULAR',
    rating: 4.7,
    studentsCount: 11250,
    syllabusSummary: [
      'Estrategias de adquisición de tráfico orgánico (SEO)',
      'Meta Business Suite: segmentación y creativos que convierten',
      'Google Ads & Google Analytics 4 (GA4): atribución y ROAS',
      'E-mail Marketing, automatizaciones y embudos de conversión'
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'react-master',
    title: 'Diplomatura en React JS Avanzado',
    subtitle: 'Lleva tus habilidades frontend al siguiente nivel dominando hooks avanzados, Zustand, animaciones y escalabilidad.',
    category: 'programming',
    duration: '8 semanas',
    discount: 50,
    originalPrice: 12000,
    currentPrice: 6000,
    monthlyFee: 500,
    tag: 'ESPECIALIZACIÓN',
    rating: 4.9,
    studentsCount: 4210,
    syllabusSummary: [
      'React hooks personalizados, Refs y optimización de renderizados',
      'Manejo de estado global con Context API, Redux Toolkit y Zustand',
      'Animación de interfaces interactivas con Framer Motion (motion)',
      'Pruebas unitarias de componentes con Jest y React Testing Library'
    ],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'growth-marketing',
    title: 'Diplomatura en Growth Marketing & Analytics',
    subtitle: 'Aprende las tácticas de crecimiento acelerado que implementan las startups tecnológicas más exitosas.',
    category: 'marketing',
    duration: '10 semanas',
    discount: 60,
    originalPrice: 16200,
    currentPrice: 6480,
    monthlyFee: 540,
    tag: 'NUEVO',
    rating: 4.6,
    studentsCount: 2180,
    syllabusSummary: [
      'Metodología Growth: experimentación ágil y bucles virales',
      'Analítica de producto con Mixpanel, Amplitude y GA4',
      'Tácticas SEO técnicas, Link-building y automatizaciones de pauta',
      'Optimización de tasa de conversión (CRO) y testeo A/B'
    ],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'data-analytics',
    title: 'Carrera de Analítica de Datos (Data Analytics)',
    subtitle: 'Domina SQL, Excel avanzado, Power BI y Python para tomar decisiones de negocio basadas en datos reales.',
    category: 'data',
    duration: '18 semanas',
    discount: 65,
    originalPrice: 21000,
    currentPrice: 7350,
    monthlyFee: 612,
    tag: 'SÚPER COMPLETO',
    rating: 4.8,
    studentsCount: 9640,
    syllabusSummary: [
      'Modelado de bases de datos relacionales y consultas con SQL',
      'Limpieza de datos complejos e indicadores clave de rendimiento (KPIs)',
      'Dashboards interactivos y narración visual de datos con Power BI',
      'Automatización de análisis de datos estructurados usando Python'
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'product-management',
    title: 'Carrera de Product Management',
    subtitle: 'Aprende a liderar equipos multidisciplinarios de tecnología definiendo la hoja de ruta de productos digitales exitosos.',
    category: 'design',
    duration: '14 semanas',
    discount: 60,
    originalPrice: 18000,
    currentPrice: 7200,
    monthlyFee: 600,
    tag: 'ALTA DEMANDA',
    rating: 4.7,
    studentsCount: 3840,
    syllabusSummary: [
      'Ciclo de vida del producto: desde la ideación hasta el lanzamiento',
      'Metodologías ágiles (Scrum/Kanban) y priorización de backlog',
      'Definición de MVPs, product-market fit y métricas clave de éxito',
      'Estrategias de go-to-market y monetización de productos SaaS'
    ],
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400'
  }
];

export const COMPANY_PARTNERS: CompanyPartner[] = [
  { id: 'ml', name: 'Mercado Libre', count: 1870, logoType: 'mercadolibre' },
  { id: 'rp', name: 'Rappi', count: 420, logoType: 'rappi' },
  { id: 'gb', name: 'Globant', count: 780, logoType: 'globant' },
  { id: 'ac', name: 'Accenture', count: 540, logoType: 'accenture' },
  { id: 'py', name: 'PedidosYa', count: 310, logoType: 'pedidosya' },
  { id: 'dp', name: 'Despegar', count: 260, logoType: 'despegar' },
];

export const LINKEDIN_TESTIMONIALS: LinkedInTestimonial[] = [
  {
    id: 'test-1',
    studentName: 'Mariana Flores Soler',
    role: 'UX/UI Designer',
    company: 'Mercado Libre',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    certificateTitle: 'Diseño UX/UI Avanzado - Promoción XLVIII',
    postContent: '¡Oficialmente graduada de CoderHub! 🎉 Hace 6 meses decidí dar un giro de 180 grados a mi carrera. De las finanzas al diseño de productos digitales. No fue fácil, pero el acompañamiento de mi tutora y las clases en vivo con feedback inmediato lo hicieron posible. Hoy empiezo mi primer día como UX Designer en Mercado Libre. ¡Gracias totales a la comunidad! 🚀💙 #cambiodecarrera #uiux #learning #coderhouse',
    likesCount: 342,
    commentsCount: 45,
    cohortDate: 'Mayo 2026'
  },
  {
    id: 'test-2',
    studentName: 'Carlos Santillán Pérez',
    role: 'Frontend Developer',
    company: 'Globant',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    certificateTitle: 'Desarrollo Frontend React - Cohorte #529',
    postContent: '¡Diploma en mano! 🎓 Quería compartir mi felicidad por haber culminado la Diplomatura en React JS. La metodología de proyectos reales te prepara realmente para los desafíos del mercado laboral. Durante el curso creé 3 proyectos que sumé a mi portafolio, y eso fue clave en los retos de código organizados por CoderHub. ¡Gracias al equipo técnico que resolvía mis dudas los sábados por la tarde! Nos vemos en las grandes ligas. 💻🔥',
    likesCount: 512,
    commentsCount: 78,
    cohortDate: 'Abril 2026'
  },
  {
    id: 'test-3',
    studentName: 'Sofía Valenzuela Juárez',
    role: 'SEO & Performance Lead',
    company: 'Rappi México',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    certificateTitle: 'Especialista en Marketing Digital Avanzado',
    postContent: 'Superar miedos y adquirir nuevas habilidades. Me certifiqué en Marketing Digital en CoderHub, donde obtuve conocimientos reales en Google Analytics 4, optimizaciones de presupuesto en Meta Ads y embudos avanzados. Es increíble cómo se aprende interactuando con alumnos de toda Latinoamérica. Hoy formo parte activa de Rappi como Performance Lead implementando las mismas estrategias que ideé en mis entregas finales.',
    likesCount: 289,
    commentsCount: 32,
    cohortDate: 'Marzo 2026'
  },
  {
    id: 'test-4',
    studentName: 'Emilio Giraldo R.',
    role: 'Junior Data Analyst',
    company: 'Accenture',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    certificateTitle: 'Data Analytics - Cohorte Especializado SQL & BI',
    postContent: 'Logro desbloqueado: ¡Certificado en Analítica de Datos! 📈 Pasé semanas formulando consultas SQL y depurando tableros en Power BI que tenían sentido para directivos. El Bootcamp de CoderHub te exige trabajar a ritmo real y responder constructivamente al feedback de los mentores. El esfuerzo valió absolutamente la pena, Accenture me reclutó a través del programa de talentos destacados. ¡A seguir aprendiendo! 🧠📊',
    likesCount: 405,
    commentsCount: 61,
    cohortDate: 'Enero 2026'
  }
];

export const SIMULATION_FAQ = [
  {
    keywords: ['html', 'css', 'grid', 'flexbox', 'maquetado'],
    response: `### 🌟 CSS Grid vs Flexbox: ¿Cuándo usar cada uno?

Ambos son sistemas de maquetación potentes en CSS modernos:

1. **Flexbox (1 Dimensión):** Ideal para alinear elementos en una sola línea (horizontal o vertical). Perfecto para barras de navegación, botones distribuidos o filas de tarjetas.
   - *Ejemplo de uso:* \`display: flex; justify-content: space-between;\`
2. **CSS Grid (2 Dimensiones):** Ideal para layouts complejos donde necesitas posicionar elementos tanto en filas como en columnas simultáneamente (grillas de fotos, estructuras bento, dashboards).
   - *Ejemplo de uso:* 
     \`\`\`css
     display: grid;
     grid-template-columns: repeat(3, 1fr);
     gap: 16px;
     \`\`\`

**⭐ Regla de oro:** Flexbox es para alineación interna de componentes, Grid es para la estructura general de la página.`
  },
  {
    keywords: ['react', 'useState', 'render', 'estado', 'hook', 'useeffect'],
    response: `### ⚛️ Hooks de React: El poder del Estado Dinámico

En React, el estado te permite responder a la interacción del usuario:

- **useState:** Declara una variable de estado que React preservará en los renders.
  \`\`\`tsx
  const [contador, setContador] = useState(0);
  \`\`\`
- **useEffect:** Permite ejecutar efectos secundarios (traer datos de un API, configurar suscripciones) tras renderizar el componente.
  - *¡Cuidado con el array de dependencias!* Si lo dejas vacío \`[]\`, se ejecuta solo al montar. Si pones variables \`[id]\`, se ejecuta cada vez que 'id' cambie.

**💡 Consejo del Tutor:** Nunca actualices el estado directamente en el cuerpo principal de tu componente o causarás bucles infinitos de renderizado.`
  },
  {
    keywords: ['figma', 'ux', 'ui', 'componentes', 'wireframe', 'prototipo'],
    response: `### 🎨 Figma Avanzado: Automatizando la UI con Auto Layout

Como diseñador UX/UI, necesitas ser rápido y consistente. Domina estas 3 herramientas indispensables:

1. **Auto Layout (Shift+A):** El equivalente UX de Flexbox. Hace que tus botones, menús y tarjetas cambien de tamaño automáticamente al modificar el contenido de texto.
2. **Components & Variants:** Crea un diseño único de botón, hazlo componente principal y crea variantes (Default, Hover, Active, Disabled). Si actualizas el principal, ¡se actualiza todo el proyecto!
3. **Smart Animate:** En el área de Prototipado, permite realizar transiciones suaves y naturales entre pantallas que compartan nombres de capas idénticos. Ideal para menús deslizables o loaders.`
  },
  {
    keywords: ['marketing', 'seo', 'ads', 'pauta', 'analitica', 'conversio', 'cro', 'funnel', 'google'],
    response: `### 🚀 Principios de CRO: Embudo de Tráfico que Convierte

Vender un curso o un producto digital requiere optimizar la tasa de conversión (Conversion Rate):

1. **La Regla de los 3 Segundos:** Tu propuesta de valor (Título Hero) debe responder claramente a 3 preguntas de inmediato: *(a) ¿Qué ofreces?, (b) ¿De qué le sirve al usuario?, (c) ¿Cómo lo consigue?*
2. **CTAs Contrastantes (Call to Action):** El botón de llamado a la acción debe usar colores altamente contrastantes (como el Naranja Coral vibrante sobre crema) para guiar la vista subconsciente.
3. **Simplificación del Formulario:** Cada campo adicional reduce la conversión un 10%. Pide únicamente Nombre y WhatsApp/Email en la primera etapa.`
  }
];

export const PLAYGROUND_SKILLS = [
  { id: 'react', name: 'React JS', category: 'Frontend', icon: '⚛️' },
  { id: 'python', name: 'Python', category: 'Data & IA', icon: '🐍' },
  { id: 'figma', name: 'Figma Pro', category: 'Diseño UX/UI', icon: '🎨' },
  { id: 'gpt', name: 'Prompt Eng.', category: 'Inteligencia Artificial', icon: '🤖' },
  { id: 'sql', name: 'Bases de Datos SQL', category: 'Backend & Data', icon: '🗄️' },
  { id: 'meta-ads', name: 'Meta & Google Ads', category: 'Marketing', icon: '💰' },
  { id: 'nodejs', name: 'Node.js & Express', category: 'Backend', icon: '🟢' },
  { id: 'seo', name: 'SEO & Copywriting', category: 'Marketing', icon: '✍️' },
  { id: 'analytics', name: 'Analítica de Datos', category: 'Data & IA', icon: '📊' },
];
