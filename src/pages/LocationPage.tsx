import { FaqSection } from '../components/FaqSection';
import { VisitSection } from '../components/VisitSection';
import { business } from '../config/business';

interface LocationPageProps {
  externalMediaAllowed: boolean;
  onEnableExternalMedia: () => void;
  onOpenBooking: () => void;
}

export function LocationPage({
  externalMediaAllowed,
  onEnableExternalMedia,
  onOpenBooking,
}: LocationPageProps) {
  const { locationPage } = business;

  return (
    <div className="pt-[72px]">
      <section
        className="w-full bg-[var(--stage)] text-[var(--alabaster)] pt-16 md:pt-24 pb-12 border-b border-[var(--line-light)]"
        data-surface="stage"
      >
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end">
          <div>
            <p className="eyebrow text-[var(--copper-on-dark)] mb-5">
              {locationPage.eyebrow}
            </p>
            <h1 className="display-serif text-[clamp(44px,6vw,84px)] text-[var(--alabaster)]">
              {locationPage.titlePrefix}{' '}
              <span className="acento acento-dark block sm:inline">
                {locationPage.titleAccent}
              </span>
            </h1>
          </div>

          <p className="text-[16px] md:text-[17px] leading-[1.68] text-[var(--alabaster-muted)] max-w-[44ch]">
            {locationPage.lead}
          </p>
        </div>
      </section>

      <VisitSection
        externalMediaAllowed={externalMediaAllowed}
        onEnableExternalMedia={onEnableExternalMedia}
        onOpenBooking={onOpenBooking}
      />

      <section
        className="w-full bg-[var(--charcoal)] text-[var(--alabaster)] py-16 md:py-20 border-b border-[var(--line-light)]"
        data-surface="charcoal"
      >
        <div className="container-editorial grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-light)]">
          {locationPage.practicalInfo.map((info) => (
            <div
              key={info.number}
              className="py-6 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="eyebrow text-[var(--copper-on-dark)] mb-3">
                {info.number}
              </p>
              <h2 className="font-serif text-[28px] leading-tight text-[var(--alabaster)] mb-3">
                {info.title}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--alabaster-muted)]">
                {info.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
