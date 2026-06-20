import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="cyber-card group block overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden border-b border-border">
        <Image
          src={project.image}
          alt={project.title}
          fill
          loading="lazy"
          className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute top-3 right-3 bg-accent text-black text-[0.6rem] font-black px-2 py-1 tracking-widest uppercase">
            Destacado
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="cyber-display text-sm md:text-base text-white mb-3 group-hover:text-accent transition-colors leading-snug">
          {project.title}
        </h3>
        <p className="text-muted text-xs uppercase tracking-wide mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[0.6rem] border border-border text-muted px-2 py-1 uppercase tracking-wider group-hover:border-accent/40 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[0.6rem] border border-border text-muted px-2 py-1 uppercase tracking-wider">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
