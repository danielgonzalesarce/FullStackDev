'use client';

import { useState, FormEvent } from 'react';
import { personalInfo } from '@/lib/data';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const message = data.get('message') as string;

    const subject = encodeURIComponent(`Contacto desde portafolio - ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  }

  return (
    <form onSubmit={handleSubmit} className="cyber-card p-6 md:p-8 space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block cyber-meta mb-2 text-accent"
        >
          Nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full bg-surface-elevated border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block cyber-meta mb-2 text-accent"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full bg-surface-elevated border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
          placeholder="tu@email.com"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block cyber-meta mb-2 text-accent"
        >
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-surface-elevated border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
          placeholder="Cuéntame sobre tu proyecto..."
        />
      </div>

      <button type="submit" className="cyber-btn-primary w-full justify-center">
        <span>Enviar Mensaje</span>
      </button>

      {status === 'sent' && (
        <p className="cyber-meta text-center text-accent">
          Se abrió tu cliente de correo. Completa el envío desde ahí.
        </p>
      )}
    </form>
  );
}
