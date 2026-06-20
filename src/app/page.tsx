import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const today = new Date().toLocaleDateString('es-PE');

  return (
    <div className="relative">
      <div className="cyber-bg-text p-8" aria-hidden>
        FULL STACK
        <br />
        DEVELOPER
      </div>

      <section className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          <div className="relative mx-auto md:mx-0 w-full max-w-sm">
            <div className="cyber-frame aspect-[3/4] relative">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 384px"
              />
              <span className="cyber-id-tag">ID: {personalInfo.idTag}</span>
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="cyber-status mb-4 justify-center md:justify-start">
              Autorizado: Acceso Nivel 5
            </p>

            <h1 className="cyber-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-3">
              {personalInfo.name}
            </h1>

            <p className="text-muted text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-6">
              {personalInfo.title} / Fullstack Architect
            </p>

            <p className="text-gray-400 text-sm leading-relaxed uppercase tracking-wide mb-8 max-w-xl">
              {personalInfo.description}
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-10">
              {personalInfo.skillTags.map((tag) => (
                <span key={tag} className="cyber-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn-primary"
              >
                <span>Mi Perfil Profesional</span>
              </a>
              <Link href="/projects" className="cyber-btn-outline">
                <span>Ver Proyectos</span>
              </Link>
            </div>

            <div className="cyber-meta mt-10 space-y-1 hidden sm:block">
              <p>ID_TAG: PORTFOLIO-{personalInfo.idTag}</p>
              <p>STATUS: ACTIVE_DEVELOPER</p>
              <p>LOCATION: {personalInfo.location.toUpperCase()} / GLOBAL</p>
              <p>LAST SYNC: {today}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-12">
          <p className="cyber-status mb-3 justify-center">Misión Activa</p>
          <h2 className="cyber-section-title">Proyectos Destacados</h2>
          <div className="cyber-divider max-w-xs mx-auto" />
          <p className="text-muted text-sm uppercase tracking-widest max-w-2xl mx-auto">
            Plataformas SaaS, e-commerce y sistemas backend con integración de
            APIs y arquitectura escalable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
