import { useState } from 'react';
import { business } from '../config/business';
import { OpenStatusBadge } from './OpenStatusBadge';

interface VisitSectionProps {
  externalMediaAllowed: boolean;
  onEnableExternalMedia: () => void;
  onOpenBooking: () => void;
}

export function VisitSection({
  externalMediaAllowed,
  onEnableExternalMedia,
  onOpenBooking,
}: VisitSectionProps) {
  const [viewMode, setViewMode] = useState<'map' | 'space'>('map');
  const { mapConsent } = business.locationPage;

  return (
    <section
      id="localizacao"
      className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
      data-surface="alabaster"
    >
      {/* Esquerda: Mapa Google Maps (com consentimento RGPD) ou vista do espaço */}
      <div className="relative min-h-[420px] lg:min-h-[640px] bg-[var(--obsidian)] border-b lg:border-b-0 lg:border-r border-[var(--line-dark)] flex flex-col">
        <div className="flex items-center justify-between border-b border-[var(--line-light)] bg-[var(--obsidian)] px-5 py-3.5 text-[var(--alabaster)]">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-pressed={viewMode === 'map'}
              className={`eyebrow cursor-pointer pb-1 border-b transition-colors duration-200 ${
                viewMode === 'map'
                  ? 'border-[var(--copper)] text-[var(--alabaster)]'
                  : 'border-transparent text-[var(--alabaster-muted)] hover:text-[var(--alabaster)]'
              }`}
            >
              {business.visit.mapTabLabel}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('space')}
              aria-pressed={viewMode === 'space'}
              className={`eyebrow cursor-pointer pb-1 border-b transition-colors duration-200 ${
                viewMode === 'space'
                  ? 'border-[var(--copper)] text-[var(--alabaster)]'
                  : 'border-transparent text-[var(--alabaster-muted)] hover:text-[var(--alabaster)]'
              }`}
            >
              {business.visit.spaceTabLabel}
            </button>
          </div>

          <a
            href={business.location.mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow text-[var(--copper-on-dark)] hover:text-[var(--alabaster)] transition-colors duration-200"
          >
            {business.visit.openMapsLabel} ↗
          </a>
        </div>

        <div className="relative flex-1 min-h-[360px] lg:min-h-[580px] overflow-hidden">
          {viewMode === 'space' ? (
            <img
              src={business.location.spacePhotoUrl}
              alt={business.location.spacePhotoAlt}
              className="h-full w-full object-cover brightness-[0.9] contrast-[1.05]"
              loading="lazy"
            />
          ) : externalMediaAllowed ? (
            <iframe
              title={business.visit.mapTitle}
              src={business.location.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="editorial-map absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full min-h-[360px] flex-col justify-between bg-[var(--stage)] p-8 sm:p-12 text-[var(--alabaster)]">
              <div className="border-b border-[var(--line-light)] pb-4 flex flex-wrap items-center justify-between gap-4">
                <span className="eyebrow text-[var(--copper-on-dark)]">
                  {mapConsent.eyebrow}
                </span>
                <span className="eyebrow text-[var(--alabaster-muted)]">
                  {business.location.coordinatesLabel}
                </span>
              </div>

              <div className="my-auto py-8 max-w-[44ch]">
                <h3 className="display-serif text-[clamp(30px,3.6vw,46px)] text-[var(--alabaster)] mb-4">
                  {mapConsent.title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.65] text-[var(--alabaster-muted)] mb-8">
                  {mapConsent.description}
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={onEnableExternalMedia}
                    className="btn btn-copper"
                  >
                    <span>{mapConsent.enableLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href={business.location.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="seta text-[var(--alabaster)] border-[var(--line-light)] hover:text-[var(--copper-hover)] hover:border-[var(--copper-hover)]"
                  >
                    <span>{mapConsent.openExternalLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--line-light)] pt-4">
                <p className="font-serif text-[22px] text-[var(--alabaster)]">
                  {business.location.street} · {business.location.postalCity}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Direita: Estado em tempo real, morada, horários e marcação */}
      <div className="section-band px-[var(--gutter)] lg:px-14 xl:px-20 flex flex-col justify-between bg-[var(--alabaster)]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <p className="eyebrow text-[var(--copper-dark)]">
              {business.visit.eyebrow}
            </p>
            <OpenStatusBadge variant="light" />
          </div>

          <h2 className="display-serif text-[clamp(40px,5vw,68px)] text-[var(--ink)] mb-8">
            {business.visit.titlePrefix}{' '}
            <span className="acento acento-light">{business.visit.titleAccent}</span>
          </h2>

          <div className="border-t border-[var(--line-dark)] pt-6 mb-10">
            <p className="font-serif text-[28px] leading-[1.1] text-[var(--ink)]">
              {business.location.street}
            </p>
            <p className="font-serif text-[24px] leading-[1.2] text-[var(--ink)] mb-3">
              {business.location.postalCity}
            </p>
            <p className="text-[15px] text-[var(--muted)] mb-3">
              {business.location.landmark}
            </p>
            <a
              href={business.contact.phoneHref}
              className="eyebrow text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
            >
              {business.contact.phoneDisplay}
            </a>
          </div>

          <div className="mb-10">
            <p className="eyebrow text-[var(--muted)] mb-3">
              {business.visit.hoursHeading}
            </p>
            <table className="w-full border-collapse border-t border-[var(--line-dark)]">
              <tbody className="divide-y divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
                {business.location.hours.map((entry) => (
                  <tr key={entry.days}>
                    <th
                      scope="row"
                      className="py-3.5 text-left font-normal text-[15px] md:text-[16px] text-[var(--ink)]"
                    >
                      {entry.days}
                    </th>
                    <td className="py-3.5 text-right font-serif text-[21px] text-[var(--ink)]">
                      {entry.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-copper"
          >
            <span>{business.booking.ctaPrimary}</span>
            <span aria-hidden="true">→</span>
          </button>

          <a
            href={business.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark"
          >
            <span>{business.contact.whatsappLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
