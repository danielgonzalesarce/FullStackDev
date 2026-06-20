import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: 'Proyecto no encontrado' };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image, alt: project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-16 relative z-10">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-muted hover:text-accent transition-colors mb-10"
      >
        <span aria-hidden>←</span> Volver a Proyectos
      </Link>

      <article className="max-w-4xl mx-auto">
        <p className="cyber-status mb-4">Detalle de Misión</p>
        <h1 className="cyber-section-title mb-6 leading-snug">
          {project.title}
        </h1>

        <div className="cyber-frame relative h-80 md:h-96 mb-10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>

        <p className="text-gray-400 text-sm uppercase tracking-wide leading-relaxed mb-10">
          {project.description}
        </p>

        <section className="mb-10">
          <h2 className="cyber-display text-base text-white mb-4">
            Tecnologías Utilizadas
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="cyber-tag text-[0.65rem] py-2">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn-primary"
            >
              <span>Ver Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn-outline"
            >
              <span>Ver Código</span>
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
