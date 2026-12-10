import { business } from '../config/business';
import { type RouteId, routeToPath } from '../hooks/useRouter';

interface HouseSectionProps {
  onNavigate: (next: RouteId) => void;
  onOpenBooking: (preset?: { service?: string; barber?: string }) => void;
}

export function HouseSection({ onNavigate, onOpenBooking }: HouseSectionProps) {
  const { house } = business.home;

  return (
    <section
      id="casa"
      className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
      data-surface="alabaster"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-start pb-16 md:pb-20 border-b border-[var(--line-dark)]">
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--line-dark)] bg-[var(--charcoal)]">
              <img
                src={house.imageUrl}
                alt={house.imageAlt}
                className="h-full w-full object-cover contrast-[1.03] saturate-[0.9]"
                loading="lazy"
              />
            </div>
            <p className="eyebrow mt-4 text-[var(--muted)]">{house.imageCaption}</p>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="eyebrow text-[var(--copper-dark)] mb-5">{house.eyebrow}</p>
              <h2 className="display-serif text-[clamp(38px,4.8vw,64px)] text-[var(--ink)] mb-8">
                {house.titlePrefix}{' '}
                <span className="acento acento-light">{house.titleAccent}</span>
              </h2>

              <div className="space-y-5 text-[16px] md:text-[17px] leading-[1.7] text-[var(--ink)] mb-10">
                {house.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8 border-t border-[var(--line-dark)] pt-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="seta text-[var(--ink)] border-[var(--ink)] hover:text-[var(--copper-dark)] hover:border-[var(--copper-dark)] cursor-pointer"
              >
                <span>{house.ctaBookingLabel}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href={routeToPath('localizacao')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('localizacao');
                }}
                className="seta text-[var(--copper-dark)] border-[var(--copper-dark)] hover:text-[var(--ink)] hover:border-[var(--ink)]"
              >
                <span>{house.ctaLocationLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Perfis individuais da equipa com marcação direta por barbeiro */}
        <div className="pt-14 md:pt-16">
          <p className="eyebrow text-[var(--copper-dark)] mb-8">{house.teamLabel}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {house.team.map((member) => (
              <article key={member.id} className="work-item flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--line-dark)] bg-[var(--charcoal)] mb-5">
                    <img
                      src={member.imageUrl}
                      alt={member.imageAlt}
                      className="h-full w-full object-cover contrast-[1.03] saturate-[0.88] transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex items-baseline justify-between gap-2 border-t border-[var(--line-dark)] pt-4 mb-2">
                    <span className="eyebrow text-[var(--copper-dark)]">
                      {member.role}
                    </span>
                    <span className="eyebrow text-[var(--muted)]">
                      {member.experience}
                    </span>
                  </div>

                  <h3 className="font-serif text-[30px] leading-[1.06] tracking-[-0.03em] text-[var(--ink)] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-[15px] leading-[1.58] text-[var(--muted)] mb-5">
                    {member.specialty}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking({ barber: member.name })}
                  className="seta self-start text-[var(--ink)] border-[var(--ink)] hover:text-[var(--copper-dark)] hover:border-[var(--copper-dark)] cursor-pointer"
                >
                  <span>
                    {house.teamBookPrefix} {member.firstName}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
