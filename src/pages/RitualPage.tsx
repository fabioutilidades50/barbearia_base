import { type RefObject } from 'react';
import { HeroRitual } from '../components/HeroRitual';
import { HouseSection } from '../components/HouseSection';
import { PhotoInterlude } from '../components/PhotoInterlude';
import { ReviewsSection } from '../components/ReviewsSection';
import { business } from '../config/business';
import { type RouteId, routeToPath } from '../hooks/useRouter';

interface RitualPageProps {
  heroRef: RefObject<HTMLElement | null>;
  onNavigate: (next: RouteId) => void;
  onOpenBooking: (preset?: { service?: string; barber?: string }) => void;
}

export function RitualPage({ heroRef, onNavigate, onOpenBooking }: RitualPageProps) {
  const { manifesto, cutsPreview, bridge } = business.home;
  const previewWorks = business.galleryPage.works.slice(0, 4);

  return (
    <>
      <HeroRitual heroRef={heroRef} onOpenBooking={() => onOpenBooking()} />

      <div id="apresentacao">
        <PhotoInterlude />

        {/* Faixa Cobre Full-Bleed: Manifesto da Casa & 3 Pilares */}
        <section
          className="section-band w-full bg-[var(--copper)] text-[var(--alabaster)]"
          data-surface="copper"
        >
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-end pb-14 md:pb-20 border-b border-[var(--line-copper)]">
              <div>
                <p className="eyebrow text-[var(--alabaster)] opacity-90 mb-5">
                  {manifesto.eyebrow}
                </p>
                <h2 className="display-serif text-[clamp(44px,6.4vw,92px)] text-[var(--ink)]">
                  {manifesto.titleInk}{' '}
                  <span className="acento acento-copper block sm:inline">
                    {manifesto.titleAlabaster}
                  </span>
                </h2>
              </div>

              <div className="flex flex-col items-start gap-8">
                <p className="max-w-[44ch] text-[16px] md:text-[18px] leading-[1.68] text-[var(--alabaster)]">
                  {manifesto.lead}
                </p>
                <a
                  href={routeToPath('servicos')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('servicos');
                  }}
                  className="seta text-[var(--alabaster)] border-[var(--alabaster)] hover:text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <span>{manifesto.ctaServicesLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-copper)] border-b border-[var(--line-copper)]">
              {manifesto.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
                >
                  <p className="eyebrow text-[var(--alabaster)] opacity-90 mb-4">
                    {pillar.number}
                  </p>
                  <h3 className="font-serif text-[30px] leading-[1.06] tracking-[-0.03em] text-[var(--alabaster)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] leading-[1.6] text-[var(--alabaster)] opacity-90">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Secção Alabastro: A Casa & Perfis Individuais dos Barbeiros */}
        <HouseSection onNavigate={onNavigate} onOpenBooking={onOpenBooking} />

        {/* Secção Carvão: Amostra de Cortes & Assinatura */}
        <section
          className="section-band w-full bg-[var(--charcoal)] text-[var(--alabaster)] border-b border-[var(--line-light)]"
          data-surface="charcoal"
        >
          <div className="container-editorial">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 md:pb-16 border-b border-[var(--line-light)]">
              <div>
                <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
                  {cutsPreview.eyebrow}
                </p>
                <h2 className="display-serif text-[clamp(38px,5vw,70px)] text-[var(--alabaster)] mb-4">
                  {cutsPreview.titlePrefix}{' '}
                  <span className="acento acento-dark">
                    {cutsPreview.titleAccent}
                  </span>
                </h2>
                <p className="max-w-[52ch] text-[16px] leading-[1.65] text-[var(--alabaster-muted)]">
                  {cutsPreview.lead}
                </p>
              </div>

              <a
                href={routeToPath('galeria')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('galeria');
                }}
                className="seta self-start md:self-end text-[var(--alabaster)] border-[var(--line-light)] hover:text-[var(--copper-hover)] hover:border-[var(--copper-hover)]"
              >
                <span>{cutsPreview.ctaGalleryLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 pt-12 md:pt-14">
              {previewWorks.map((item) => (
                <article key={item.number} className="work-item group">
                  <div className="work-frame mb-5">
                    <img src={item.imageUrl} alt={item.imageAlt} loading="lazy" />
                  </div>

                  <div className="border-t border-[var(--line-light)] pt-4">
                    <p className="eyebrow text-[var(--copper-on-dark)] mb-2">
                      {item.number} · {item.categoryLabel}
                    </p>
                    <h3 className="work-title font-serif text-[28px] leading-[1.04] tracking-[-0.03em] text-[var(--alabaster)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[var(--alabaster-muted)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Secção Alabastro: Avaliações Google */}
        <ReviewsSection />

        {/* Ponte Editorial: Serviços ou Localização */}
        <section
          className="w-full bg-[var(--stage)] text-[var(--alabaster)] py-20 md:py-28 border-b border-[var(--line-light)]"
          data-surface="stage"
        >
          <div className="container-editorial flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-[56ch]">
              <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
                {bridge.eyebrow}
              </p>
              <h2 className="display-serif text-[clamp(34px,4.4vw,58px)] text-[var(--alabaster)] mb-4">
                {bridge.title}
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.65] text-[var(--alabaster-muted)]">
                {bridge.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={routeToPath('servicos')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('servicos');
                }}
                className="btn btn-copper"
              >
                <span>{bridge.ctaServices}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={routeToPath('localizacao')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('localizacao');
                }}
                className="btn btn-outline-light"
              >
                <span>{bridge.ctaLocation}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
