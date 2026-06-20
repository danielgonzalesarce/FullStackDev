import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Explora mi portafolio de proyectos full stack: SaaS hotelero, e-commerce premium y simulación bancaria.',
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10">
      <p className="cyber-status mb-4">Archivo de Misiones</p>
      <h1 className="cyber-section-title mb-2">Mis Proyectos</h1>
      <div className="cyber-divider max-w-xs" />
      <p className="text-muted text-sm uppercase tracking-widest mb-12 max-w-2xl">
        Proyectos reales en gestión hotelera, e-commerce premium y simulación
        bancaria — React, TypeScript, Java y Python
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
