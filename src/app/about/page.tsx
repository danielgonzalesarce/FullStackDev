import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

const skills = [
  'JavaScript / TypeScript',
  'React 18 & Vite',
  'Java & Spring Boot',
  'Python & Django',
  'MySQL & PostgreSQL',
  'Tailwind CSS & Figma',
  'Google Gemini API',
  'Git & GitHub',
];

const certifications = [
  'Ciberseguridad – CISCO Networking Academy (2024)',
  'Exploring Networking with Cisco Packet Tracer – CISCO (2024)',
  'Getting Started with Cisco Packet Tracer – CISCO (2024)',
  'Nivel Intermedio de Excel – Fundación Romero (2023)',
  'Pauta Digital – Fundación Romero (2023)',
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10">
      <div className="max-w-4xl mx-auto">
        <p className="cyber-status mb-4">Perfil Completo</p>
        <h1 className="cyber-section-title mb-2">Sobre Mí</h1>
        <div className="cyber-divider" />

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="md:col-span-1">
            <div className="cyber-frame aspect-square relative">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover object-top"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <span className="cyber-id-tag">ID: {personalInfo.idTag}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="cyber-display text-xl text-white mb-6">
              ¡Hola! Soy Daniel
            </h2>
            <div className="space-y-4 text-gray-400 text-sm leading-relaxed uppercase tracking-wide">
              <p>
                Soy Desarrollador Full Stack con experiencia en React 18,
                TypeScript, Java (Spring Boot) y Django. Me especializo en la
                integración de APIs como Google Gemini, WhatsApp Business y
                Mercado Pago, y en el desarrollo de plataformas SaaS orientadas
                a resultados medibles.
              </p>
              <p>
                He liderado proyectos como Lumina Hospitality, una plataforma
                SaaS de gestión hotelera, y LuxeTech, un e-commerce premium con
                pagos automatizados. Mi enfoque combina arquitectura escalable,
                diseño UI/UX responsivo y código mantenible.
              </p>
              <p>
                Actualmente curso la carrera técnica en Diseño y Desarrollo de
                Software en TECSUP (Lima, Perú). Busco seguir creciendo en
                desarrollo web full stack y contribuir a proyectos de alto
                impacto.
              </p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="cyber-display text-lg text-white mb-6">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {skills.map((skill) => (
              <div
                key={skill}
                className="cyber-card p-4 text-center hover:border-accent/50"
              >
                <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                  {skill}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="cyber-display text-lg text-white mb-6">Educación</h2>
          <div className="cyber-card p-6 border-l-2 border-l-accent">
            <h3 className="cyber-display text-sm text-white mb-2">
              TECSUP – Lima, Perú
            </h3>
            <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
              Carrera Técnica en Diseño y Desarrollo de Software
            </p>
            <p className="cyber-meta mb-2">Mayo 2024 – 2026 (En curso)</p>
            <p className="text-muted text-xs uppercase tracking-wide">
              Cursos: Base de Datos Avanzado, Desarrollo de Aplicaciones en
              Internet, Estructuras de Datos, Diseño UX/UI
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="cyber-display text-lg text-white mb-6">
            Certificaciones
          </h2>
          <ul className="cyber-card p-6 space-y-3">
            {certifications.map((cert) => (
              <li
                key={cert}
                className="text-muted text-xs uppercase tracking-wide flex gap-3"
              >
                <span className="text-accent shrink-0">▸</span>
                {cert}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="cyber-display text-lg text-white mb-6">Idiomas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="cyber-card p-5 text-center">
              <p className="cyber-display text-sm text-white">Español</p>
              <p className="cyber-meta mt-1">Nativo</p>
            </div>
            <div className="cyber-card p-5 text-center">
              <p className="cyber-display text-sm text-white">Inglés</p>
              <p className="cyber-meta mt-1">A1 — Básico / En desarrollo</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
