import { useState } from 'react';
import { business, type GalleryCategoryId } from '../config/business';

interface GalleryPageProps {
  onOpenBooking: (preset?: { service?: string; barber?: string }) => void;
}

export function GalleryPage({ onOpenBooking }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('todos');
  const { galleryPage } = business;

  const filteredWorks = galleryPage.works.filter(
    (work) => activeCategory === 'todos' || work.category === activeCategory
  );

  return (
    <div className="pt-[72px]">
      <section
        className="w-full bg-[var(--charcoal)] text-[var(--alabaster)] pt-16 md:pt-24 pb-12 border-b border-[var(--line-light)]"
        data-surface="charcoal"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-12 border-b border-[var(--line-light)]">
            <div>
              <p className="eyebrow text-[var(--copper-on-dark)] mb-5">
                {galleryPage.eyebrow}
              </p>
              <h1 className="display-serif text-[clamp(44px,6vw,84px)] text-[var(--alabaster)]">
                {galleryPage.titlePrefix}{' '}
                <span className="acento acento-dark block sm:inline">
                  {galleryPage.titleAccent}
                </span>
              </h1>
            </div>

            <p className="text-[16px] md:text-[17px] leading-[1.68] text-[var(--alabaster-muted)] max-w-[44ch]">
              {galleryPage.lead}
            </p>
          </div>

          <nav
            aria-label={galleryPage.filterLabel}
            className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-8"
          >
            {galleryPage.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-active={isActive}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`filter-tab ${
                    isActive
                      ? 'text-[var(--alabaster)]'
                      : 'text-[var(--alabaster-muted)] hover:text-[var(--alabaster)]'
                  }`}
                >
                  {isActive && <span className="step-dot" aria-hidden="true" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <section
        className="section-band w-full bg-[var(--obsidian)] text-[var(--alabaster)] border-b border-[var(--line-light)]"
        data-surface="obsidian"
      >
        <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredWorks.map((work) => (
            <article key={work.number} className="work-item flex flex-col justify-between">
              <div>
                <div className="work-frame mb-6">
                  <img src={work.imageUrl} alt={work.imageAlt} loading="lazy" />
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--line-light)] pt-4 mb-3">
                  <span className="eyebrow text-[var(--copper-on-dark)]">
                    {work.number} · {work.categoryLabel}
                  </span>
                </div>

                <h2 className="work-title font-serif text-[32px] leading-[1.04] tracking-[-0.03em] text-[var(--alabaster)] mb-3">
                  {work.title}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[var(--alabaster-muted)] mb-6">
                  {work.description}
                </p>
              </div>

              <div>
                <dl className="divide-y divide-[var(--line-light)] border-y border-[var(--line-light)] mb-6 text-[14px]">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="eyebrow text-[var(--alabaster-muted)]">
                      {galleryPage.specLabels.idealFor}
                    </dt>
                    <dd className="text-right text-[var(--alabaster)]">
                      {work.idealFor}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="eyebrow text-[var(--alabaster-muted)]">
                      {galleryPage.specLabels.maintenance}
                    </dt>
                    <dd className="text-right text-[var(--alabaster)]">
                      {work.maintenance}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="eyebrow text-[var(--alabaster-muted)]">
                      {galleryPage.specLabels.service}
                    </dt>
                    <dd className="text-right text-[var(--copper-on-dark)]">
                      {work.recommendedService}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: work.recommendedService })}
                  className="seta text-[var(--alabaster)] border-[var(--line-light)] hover:text-[var(--copper-hover)] hover:border-[var(--copper-hover)] cursor-pointer"
                >
                  <span>{galleryPage.specLabels.bookStyle}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
        data-surface="alabaster"
      >
        <div className="container-editorial">
          <div className="pb-12 border-b border-[var(--line-dark)]">
            <p className="eyebrow text-[var(--copper-dark)] mb-4">
              {galleryPage.strengthsSection.eyebrow}
            </p>
            <h2 className="display-serif text-[clamp(38px,5vw,68px)] text-[var(--ink)]">
              {galleryPage.strengthsSection.titlePrefix}{' '}
              <span className="acento acento-light">
                {galleryPage.strengthsSection.titleAccent}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
            {galleryPage.strengthsSection.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="eyebrow text-[var(--copper-dark)] mb-4">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-[30px] leading-[1.08] tracking-[-0.03em] text-[var(--ink)] mb-4">
                  {pillar.title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.65] text-[var(--ink)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-band w-full bg-[var(--copper)] text-[var(--alabaster)]"
        data-surface="copper"
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--line-copper)]">
            <div>
              <p className="eyebrow text-[var(--alabaster)] opacity-90 mb-4">
                {galleryPage.styleGuide.eyebrow}
              </p>
              <h2 className="display-serif text-[clamp(38px,5.2vw,72px)] text-[var(--ink)]">
                {galleryPage.styleGuide.titleInk}{' '}
                <span className="acento acento-copper">
                  {galleryPage.styleGuide.titleAlabaster}
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="seta self-start md:self-end text-[var(--alabaster)] border-[var(--alabaster)] hover:text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
            >
              <span>{galleryPage.styleGuide.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line-copper)]">
                  <th className="py-4 pr-6 eyebrow text-[var(--alabaster)] opacity-90">
                    {galleryPage.styleGuide.headers.profile}
                  </th>
                  <th className="py-4 px-6 eyebrow text-[var(--alabaster)] opacity-90">
                    {galleryPage.styleGuide.headers.frequency}
                  </th>
                  <th className="py-4 px-6 eyebrow text-[var(--alabaster)] opacity-90">
                    {galleryPage.styleGuide.headers.recommendation}
                  </th>
                  <th className="py-4 pl-6 eyebrow text-[var(--alabaster)] opacity-90 text-right">
                    {galleryPage.styleGuide.headers.service}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line-copper)] border-b border-[var(--line-copper)]">
                {galleryPage.styleGuide.rows.map((row) => (
                  <tr key={row.profile}>
                    <td className="py-6 pr-6 font-serif text-[24px] leading-tight text-[var(--alabaster)]">
                      {row.profile}
                    </td>
                    <td className="py-6 px-6 eyebrow text-[var(--alabaster)] whitespace-nowrap">
                      {row.frequency}
                    </td>
                    <td className="py-6 px-6 text-[15px] text-[var(--alabaster)] opacity-90">
                      {row.recommendation}
                    </td>
                    <td className="py-6 pl-6 text-right font-serif text-[24px] text-[var(--alabaster)] whitespace-nowrap">
                      {row.service}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
