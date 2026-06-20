import { personalInfo } from '@/lib/data';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="cyber-meta text-center md:text-left space-y-1">
            <p>ID_TAG: {personalInfo.idTag}</p>
            <p>STATUS: ACTIVE_DEVELOPER</p>
            <p>LOCATION: {personalInfo.location.toUpperCase()}</p>
          </div>

          <ul className="flex gap-6">
            {[
              { label: 'GitHub', href: personalInfo.github },
              { label: 'LinkedIn', href: personalInfo.linkedin },
              { label: 'Email', href: `mailto:${personalInfo.email}` },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className="text-xs font-semibold tracking-widest uppercase text-muted hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="cyber-divider mt-6 mb-4" />

        <p className="cyber-meta text-center">
          &copy; {year} {personalInfo.name} — TODOS LOS DERECHOS RESERVADOS
        </p>
      </div>
    </footer>
  );
}
