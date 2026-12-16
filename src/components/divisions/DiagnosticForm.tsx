'use client';

import { useState, type FormEvent } from 'react';
import { enterpriseWhatsApp } from '@/lib/site';

export default function DiagnosticForm({
  sectors,
  services,
}: {
  sectors: string[];
  services: string[];
}) {
  const [draft, setDraft] = useState('');

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ['Hola, quisiera solicitar un diagnóstico tecnológico con SURNOVA Solutions.'];
    data.forEach((value, field) => {
      const answer = String(value).trim();
      if (answer) message.push(`${field}: ${answer}`);
    });
    setDraft(message.join('\n'));
  }

  return (
    <form
      className="grid min-w-0 gap-5 rounded-2xl bg-white p-5 text-sm font-semibold text-primary sm:grid-cols-2 sm:p-8 [&_input]:mt-2 [&_select]:mt-2"
      onSubmit={prepareMessage}
      onChange={() => setDraft('')}
    >
      <label>
        Nombre completo
        <input
          className="input-field"
          name="Nombre"
          autoComplete="name"
          required
          pattern=".*\S.*"
          maxLength={80}
        />
      </label>
      <label>
        Empresa
        <input
          className="input-field"
          name="Empresa"
          autoComplete="organization"
          required
          pattern=".*\S.*"
          maxLength={100}
        />
      </label>
      <label>
        Correo electrónico
        <input
          className="input-field"
          name="Correo"
          type="email"
          autoComplete="email"
          required
          maxLength={120}
        />
      </label>
      <label>
        Teléfono o WhatsApp
        <input
          className="input-field"
          name="Teléfono"
          type="tel"
          autoComplete="tel"
          required
          pattern="\+?(?:[ \(\)\-]*[0-9]){7,15}[ \(\)\-]*"
          title="Incluye entre 7 y 15 dígitos"
          maxLength={24}
        />
      </label>
      <label className="min-w-0">
        Sector empresarial
        <select name="Sector" className="input-field !pr-8" required defaultValue="">
          <option value="" disabled>
            Elige tu sector
          </option>
          {sectors.map((sector) => (
            <option key={sector}>{sector}</option>
          ))}
          <option>Otro sector</option>
        </select>
      </label>
      <label className="min-w-0">
        Tipo de solución requerida
        <select name="Solución" className="input-field !pr-8" required defaultValue="">
          <option value="" disabled>
            Elige una solución
          </option>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
          <option>Necesito orientación</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        Descripción de la necesidad
        <textarea
          className="input-field mt-2"
          name="Necesidad"
          required
          maxLength={700}
          rows={4}
          onChange={(event) =>
            event.target.setCustomValidity(
              event.target.value.trim() ? '' : 'Describe tu necesidad.'
            )
          }
          placeholder="¿Qué proceso quieres mejorar y cómo lo gestionas hoy?"
        />
      </label>
      <p className="font-normal leading-relaxed text-slate-600 sm:col-span-2">
        Revisa el mensaje y envíalo desde WhatsApp al +504 8978-3555.
      </p>
      <div className="min-w-0 sm:col-span-2" aria-live="polite">
        {draft && (
          <div className="mb-4 rounded-xl bg-muted p-4">
            <h3 className="mb-2 font-bold">Borrador de la solicitud</h3>
            <p className="whitespace-pre-wrap break-words font-normal leading-relaxed">{draft}</p>
          </div>
        )}
        {draft ? (
          <a
            href={enterpriseWhatsApp(draft)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark w-full"
          >
            Abrir en WhatsApp
          </a>
        ) : (
          <button className="btn-dark w-full" type="submit">
            Revisar solicitud
          </button>
        )}
      </div>
    </form>
  );
}
