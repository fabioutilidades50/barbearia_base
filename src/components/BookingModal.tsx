import { useEffect, useMemo, useState } from 'react';
import { business } from '../config/business';

interface BookingModalProps {
  open: boolean;
  initialService?: string;
  initialBarber?: string;
  onClose: () => void;
}

export function BookingModal({
  open,
  initialService,
  initialBarber,
  onClose,
}: BookingModalProps) {
  const allServices = useMemo(
    () => business.servicesPage.menuGroups.flatMap((group) => group.items),
    []
  );

  const defaultService = initialService ?? allServices[0]?.name ?? '';
  const defaultBarber = initialBarber ?? business.bookingModal.anyBarberLabel;
  const defaultSlot = business.bookingModal.slots[0] ?? '';

  const [selectedService, setSelectedService] = useState(defaultService);
  const [selectedBarber, setSelectedBarber] = useState(defaultBarber);
  const [selectedSlot, setSelectedSlot] = useState(defaultSlot);

  useEffect(() => {
    if (!open) return;
    setSelectedService(initialService ?? allServices[0]?.name ?? '');
    setSelectedBarber(initialBarber ?? business.bookingModal.anyBarberLabel);
    setSelectedSlot(business.bookingModal.slots[0] ?? '');
  }, [allServices, initialBarber, initialService, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  const { bookingModal } = business;
  const serviceObj = allServices.find((s) => s.name === selectedService) ?? allServices[0];

  const whatsappMessage = [
    bookingModal.whatsappGreeting,
    `• ${bookingModal.stepServiceLabel}: ${serviceObj?.name ?? selectedService} (${serviceObj?.price ?? ''})`,
    `• ${bookingModal.stepBarberLabel}: ${selectedBarber}`,
    `• ${bookingModal.stepSlotLabel}: ${selectedSlot}`,
  ].join('\n');

  const whatsappHref = `${business.contact.whatsappBaseUrl}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-[rgba(13,12,11,0.82)] p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-surface="obsidian"
    >
      <div className="w-full max-w-[780px] max-h-[92svh] overflow-y-auto border border-[var(--line-light)] bg-[var(--obsidian)] text-[var(--alabaster)]">
        {/* Cabeçalho */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line-light)] px-6 py-6 md:px-10 md:py-8">
          <div>
            <p className="eyebrow text-[var(--copper-on-dark)] mb-2">
              {bookingModal.eyebrow}
            </p>
            <h2
              id="booking-modal-title"
              className="display-serif text-[clamp(32px,4.2vw,48px)] text-[var(--alabaster)]"
            >
              {bookingModal.titlePrefix}{' '}
              <span className="acento acento-dark">{bookingModal.titleAccent}</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={bookingModal.closeLabel}
            className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center border border-[var(--line-light)] text-[20px] text-[var(--alabaster)] hover:border-[var(--copper)] hover:text-[var(--copper-on-dark)] transition-colors duration-200 cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-6 md:px-10 md:py-8 space-y-8">
          {/* Passo 1: Serviço */}
          <div>
            <p className="eyebrow text-[var(--alabaster-muted)] mb-3">
              {bookingModal.stepServiceLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {allServices.map((service) => {
                const active = service.name === selectedService;
                return (
                  <button
                    key={service.number}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedService(service.name)}
                    className={`flex items-baseline justify-between gap-3 border px-4 py-3 text-left transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'border-[var(--copper)] bg-[rgba(184,74,39,0.16)] text-[var(--alabaster)]'
                        : 'border-[var(--line-light)] text-[var(--alabaster-muted)] hover:border-[var(--alabaster)] hover:text-[var(--alabaster)]'
                    }`}
                  >
                    <span className="font-serif text-[21px] leading-tight text-[var(--alabaster)]">
                      {service.name}
                    </span>
                    <span className="eyebrow shrink-0 text-[var(--copper-on-dark)]">
                      {service.duration} · {service.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Passo 2: Barbeiro */}
          <div>
            <p className="eyebrow text-[var(--alabaster-muted)] mb-3">
              {bookingModal.stepBarberLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={selectedBarber === bookingModal.anyBarberLabel}
                onClick={() => setSelectedBarber(bookingModal.anyBarberLabel)}
                className={`border px-4 py-3 text-left text-[13px] uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                  selectedBarber === bookingModal.anyBarberLabel
                    ? 'border-[var(--copper)] bg-[rgba(184,74,39,0.16)] text-[var(--alabaster)]'
                    : 'border-[var(--line-light)] text-[var(--alabaster-muted)] hover:border-[var(--alabaster)]'
                }`}
              >
                {bookingModal.anyBarberLabel}
              </button>

              {business.home.house.team.map((member) => {
                const active = selectedBarber === member.name;
                return (
                  <button
                    key={member.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedBarber(member.name)}
                    className={`flex items-baseline justify-between gap-2 border px-4 py-3 text-left transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'border-[var(--copper)] bg-[rgba(184,74,39,0.16)] text-[var(--alabaster)]'
                        : 'border-[var(--line-light)] text-[var(--alabaster-muted)] hover:border-[var(--alabaster)]'
                    }`}
                  >
                    <span className="font-serif text-[21px] text-[var(--alabaster)]">
                      {member.name}
                    </span>
                    <span className="eyebrow text-[var(--alabaster-muted)]">
                      {member.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Passo 3: Período */}
          <div>
            <p className="eyebrow text-[var(--alabaster-muted)] mb-3">
              {bookingModal.stepSlotLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {bookingModal.slots.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={`border px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'border-[var(--copper)] bg-[var(--copper)] text-[var(--alabaster)]'
                        : 'border-[var(--line-light)] text-[var(--alabaster-muted)] hover:border-[var(--alabaster)]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Resumo + Ações finais */}
          <div className="border-t border-[var(--line-light)] pt-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="eyebrow text-[var(--alabaster-muted)]">
                {bookingModal.summaryLabel}
              </span>
              <p className="font-serif text-[23px] text-[var(--alabaster)]">
                {serviceObj?.name} · {selectedBarber} · {selectedSlot}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-copper flex-1 justify-between"
              >
                <span>{bookingModal.whatsappCtaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={business.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light flex-1 justify-between"
              >
                <span>{bookingModal.directCtaLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
