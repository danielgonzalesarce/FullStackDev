import Link from 'next/link';
import { personalInfo } from '@/lib/data';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/projects', label: 'Proyectos' },
  { href: '/about', label: 'Sobre Mí' },
  { href: '/contact', label: 'Contacto' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <span className="cyber-display text-sm md:text-base text-white group-hover:text-accent transition-colors">
            DGA
          </span>
          <span className="hidden sm:inline bg-accent text-black text-[0.6rem] font-black px-2 py-0.5 tracking-widest">
            DEV
          </span>
        </Link>

        <ul className="cyber-nav-pill flex items-center gap-1 px-2 py-1.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block px-3 py-1.5 text-[0.65rem] md:text-xs font-semibold tracking-widest uppercase text-muted hover:text-white hover:bg-white/5 rounded-full transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-border text-muted hover:text-white hover:border-accent transition-colors"
          aria-label="GitHub"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A8.996 8.996 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
