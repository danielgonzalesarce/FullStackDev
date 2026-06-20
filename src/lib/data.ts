import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'lumina-hospitality',
    title: 'Lumina Hospitality – Plataforma SaaS Hotelera',
    description:
      'Plataforma Full Stack para centralizar la gestión de reservas de hoteles boutique, con asistente virtual 24/7 integrado vía Google Gemini y WhatsApp Business API.',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop',
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Google Gemini API',
      'WhatsApp Business API',
    ],
    githubUrl: 'https://github.com/danielgonzalesarce',
    featured: true,
  },
  {
    slug: 'luxetech-ecommerce',
    title: 'LuxeTech – E-commerce Premium',
    description:
      'Sistema de ventas end-to-end con integración de Mercado Pago, motor de inventario automatizado y módulo administrativo para control de envíos.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop',
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Mercado Pago',
      'MySQL',
    ],
    githubUrl: 'https://github.com/danielgonzalesarce',
    featured: true,
  },
  {
    slug: 'simulador-bancario-tecsup',
    title: 'Simulador de Sistema Bancario – TECSUP',
    description:
      'Software de simulación financiera con consistencia de saldos bajo transacciones concurrentes y colas FIFO para gestión de turnos bajo alta carga.',
    image:
      'https://images.unsplash.com/photo-1554224311-beee415c201f?w=800&auto=format&fit=crop',
    technologies: ['Java', 'Python', 'MySQL', 'SQL Server', 'Estructuras de Datos'],
    githubUrl: 'https://github.com/danielgonzalesarce',
    featured: false,
  },
];

export const personalInfo = {
  name: 'Daniel Alexander Gonzales Arce',
  title: 'Desarrollador Full Stack',
  description:
    'Desarrollador Full Stack con experiencia en React, TypeScript, Java (Spring Boot) y Django. Especializado en integración de APIs y desarrollo de plataformas SaaS escalables.',
  email: 'daniel.gonzales.a@tecsup.edu.pe',
  phone: '(+51) 936 068 781',
  location: 'Lima, Perú',
  github: 'https://github.com/danielgonzalesarce',
  linkedin:
    'https://linkedin.com/in/daniel-alexander-gonzales-arce-537576383',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://my-portfolio.vercel.app',
  avatar: '/img/1769545103618.jpg',
  idTag: 'DGA-001',
  skillTags: ['REACT 18', 'SPRING BOOT', 'SAAS', 'APIs'],
};
