import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Contacta a ${personalInfo.name}. Desarrollador Full Stack disponible para proyectos y colaboraciones.`,
  openGraph: {
    title: 'Contacto',
    description: `Ponte en contacto con ${personalInfo.name}, ${personalInfo.title}.`,
  },
};

const contactChannels = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    label: 'Teléfono',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, '')}`,
  },
  {
    label: 'LinkedIn',
    value: 'Perfil profesional',
    href: personalInfo.linkedin,
  },
  {
    label: 'GitHub',
    value: 'danielgonzalesarce',
    href: personalInfo.github,
  },
];

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10">
      <div className="max-w-5xl mx-auto">
        <p className="cyber-status mb-4">Canal de Comunicación</p>
        <h1 className="cyber-section-title mb-2">Contacto</h1>
        <div className="cyber-divider max-w-xs" />
        <p className="text-muted text-sm uppercase tracking-widest mb-12 max-w-2xl">
          ¿Tienes un proyecto en mente? Escríbeme y conversemos sobre cómo puedo
          ayudarte.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="cyber-card p-6 border-l-2 border-l-accent">
              <h2 className="cyber-display text-sm text-white mb-4">
                Información de Contacto
              </h2>
              <ul className="space-y-4">
                {contactChannels.map((channel) => (
                  <li key={channel.label}>
                    <p className="cyber-meta text-accent mb-1">
                      {channel.label}
                    </p>
                    <a
                      href={channel.href}
                      target={
                        channel.label === 'LinkedIn' ||
                        channel.label === 'GitHub'
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        channel.label === 'LinkedIn' ||
                        channel.label === 'GitHub'
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      {channel.value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cyber-card p-6">
              <h2 className="cyber-display text-sm text-white mb-3">
                Ubicación
              </h2>
              <p className="text-muted text-sm uppercase tracking-wide">
                {personalInfo.location}
              </p>
              <div className="cyber-meta mt-4 space-y-1">
                <p>ID_TAG: CONTACT-{personalInfo.idTag}</p>
                <p>STATUS: AVAILABLE</p>
                <p>RESPONSE TIME: 24-48H</p>
              </div>
            </div>

            <a
              href={`https://wa.me/51936068781`}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn-outline w-full justify-center"
            >
              <span>WhatsApp Directo</span>
            </a>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
