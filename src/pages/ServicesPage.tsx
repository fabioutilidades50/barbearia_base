import { useState } from 'react';
import { business, type ServiceCategoryId } from '../config/business';

interface ServicesPageProps {
  onOpenBooking: (preset?: { service?: string; barber?: string }) => void;
}

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('todos');
  const { servicesPage } = business;

  const showSpotlight = activeCategory === 'todos' || activeCategory === 'rituais';
  const showProducts = activeCategory === 'todos' || activeCategory === 'produtos';
  const showGifts = activeCategory === 'todos' || activeCategory === 'vales';
  const visibleGroups =
    activeCategory === 'produtos' || activeCategory === 'vales'
      ? []
      : servicesPage.menuGroups.filter(
          (group) => activeCategory === 'todos' || group.id === activeCategory
        );

  const buildProductReserveUrl = (productName: string) =>
    `${business.contact.whatsappBaseUrl}?text=${encodeURIComponent(
      `${servicesPage.productsSection.ctaLabel}: ${productName}`
    )}`;

  const buildGiftOrderUrl = (tierName: string, price: string) =>
    `${business.contact.whatsappBaseUrl}?text=${encodeURIComponent(
      `${servicesPage.giftCards.whatsappPrefix} (${tierName} · ${price}).`
    )}`;

  return (
    <div className="pt-[72px]">
      {/* Cabeçalho de página em Palco + barra de filtros hairline */}
      <section
        className="w-full bg-[var(--stage)] text-[var(--alabaster)] pt-16 md:pt-24 pb-12 border-b border-[var(--line-light)]"
        data-surface="stage"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-12 border-b border-[var(--line-light)]">
            <div>
              <p className="eyebrow text-[var(--copper-on-dark)] mb-5">
                {servicesPage.eyebrow}
              </p>
              <h1 className="display-serif text-[clamp(44px,6vw,84px)] text-[var(--alabaster)]">
                {servicesPage.titlePrefix}{' '}
                <span className="acento acento-dark block sm:inline">
                  {servicesPage.titleAccent}
                </span>
              </h1>
            </div>

            <div className="space-y-4">
              <p className="text-[16px] md:text-[17px] leading-[1.68] text-[var(--alabaster-muted)] max-w-[44ch]">
                {servicesPage.lead}
              </p>
              <p className="eyebrow text-[var(--alabaster-muted)]">
                {servicesPage.vatNote}
              </p>
            </div>
          </div>

          <nav
            aria-label={servicesPage.filterLabel}
            className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-8"
          >
            {servicesPage.categories.map((cat) => {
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

      {/* Destaque Editorial: Mais Recomendado */}
      {showSpotlight && (
        <section
          className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] bg-[var(--obsidian)] text-[var(--alabaster)] border-b border-[var(--line-light)]"
          data-surface="obsidian"
        >
          <div className="relative min-h-[340px] lg:min-h-[560px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--line-light)]">
            <img
              src={servicesPage.spotlight.imageUrl}
              alt={servicesPage.spotlight.imageAlt}
              className="h-full w-full object-cover brightness-[0.86] contrast-[1.06] saturate-[0.86]"
            />
          </div>

          <div
            className="bg-[var(--copper)] text-[var(--alabaster)] px-[var(--gutter)] lg:px-14 xl:px-20 py-14 md:py-20 flex flex-col justify-between"
            data-surface="copper"
          >
            <div>
              <span className="badge-editorial text-[var(--alabaster)] mb-6">
                {servicesPage.spotlight.badge}
              </span>
              <h2 className="display-serif text-[clamp(38px,4.6vw,64px)] text-[var(--ink)] mb-5">
                {servicesPage.spotlight.name}
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.68] text-[var(--alabaster)] max-w-[46ch] mb-8">
                {servicesPage.spotlight.subtitle}
              </p>

              <p className="eyebrow text-[var(--alabaster)] opacity-90 mb-3">
                {servicesPage.spotlight.includesLabel}
              </p>
              <ul className="divide-y divide-[var(--line-copper)] border-y border-[var(--line-copper)] mb-10">
                {servicesPage.spotlight.includes.map((line) => (
                  <li
                    key={line}
                    className="py-3 text-[15px] leading-[1.5] text-[var(--alabaster)]"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-baseline gap-5">
                <span className="font-serif text-[48px] leading-none text-[var(--alabaster)]">
                  {servicesPage.spotlight.price}
                </span>
                <span className="eyebrow text-[var(--alabaster)] opacity-90">
                  {servicesPage.spotlight.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking({ service: servicesPage.spotlight.name })}
                className="btn btn-outline-dark !bg-[var(--ink)] !text-[var(--alabaster)] hover:!bg-[var(--alabaster)] hover:!text-[var(--ink)] hover:!border-[var(--alabaster)]"
              >
                <span>{servicesPage.spotlight.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Carta de Serviços em Alabastro com hairlines e hierarquia clara */}
      {visibleGroups.length > 0 && (
        <section
          className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
          data-surface="alabaster"
        >
          <div className="container-editorial space-y-20">
            {visibleGroups.map((group) => (
              <div key={group.id}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--ink)]">
                  <div>
                    <p className="eyebrow text-[var(--copper-dark)] mb-2">
                      {group.eyebrow}
                    </p>
                    <h2 className="display-serif text-[clamp(34px,4vw,52px)] text-[var(--ink)]">
                      {group.title}
                    </h2>
                  </div>
                </div>

                <div className="divide-y divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
                  {group.items.map((item) => (
                    <div
                      key={item.number}
                      className="grid grid-cols-1 lg:grid-cols-[64px_1.15fr_1.4fr_auto] items-baseline gap-4 lg:gap-8 py-8"
                    >
                      <span className="eyebrow text-[var(--copper-dark)]">
                        {item.number}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="font-serif text-[30px] md:text-[34px] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="badge-editorial text-[var(--copper-dark)]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="eyebrow text-[var(--muted)]">
                          {item.detail}
                        </p>
                      </div>

                      <p className="text-[15px] md:text-[16px] leading-[1.6] text-[var(--ink)] max-w-[46ch]">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 pt-2 lg:pt-0">
                        <span className="eyebrow text-[var(--muted)]">
                          {item.duration}
                        </span>
                        <span className="font-serif text-[30px] leading-none text-[var(--ink)]">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenBooking({ service: item.name })}
                          aria-label={`${business.booking.ctaService} ${item.name}`}
                          className="seta text-[var(--ink)] border-[var(--ink)] hover:text-[var(--copper-dark)] hover:border-[var(--copper-dark)] cursor-pointer"
                        >
                          <span>{business.booking.ctaService}</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Produtos de Bancada (Loja da Casa) sobre Carvão */}
      {showProducts && (
        <section
          className="section-band w-full bg-[var(--charcoal)] text-[var(--alabaster)] border-b border-[var(--line-light)]"
          data-surface="charcoal"
        >
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end pb-14 border-b border-[var(--line-light)]">
              <div>
                <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
                  {servicesPage.productsSection.eyebrow}
                </p>
                <h2 className="display-serif text-[clamp(38px,5vw,68px)] text-[var(--alabaster)]">
                  {servicesPage.productsSection.titlePrefix}{' '}
                  <span className="acento acento-dark">
                    {servicesPage.productsSection.titleAccent}
                  </span>
                </h2>
              </div>

              <p className="text-[16px] leading-[1.68] text-[var(--alabaster-muted)] max-w-[44ch]">
                {servicesPage.productsSection.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 pt-14">
              {servicesPage.productsSection.items.map((product) => (
                <article
                  key={product.number}
                  className="work-item flex flex-col justify-between border-b border-[var(--line-light)] pb-6"
                >
                  <div>
                    <div className="work-frame mb-5">
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        loading="lazy"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--line-light)] pt-4 mb-3">
                      <span className="eyebrow text-[var(--copper-on-dark)]">
                        {product.number} · {product.volume}
                      </span>
                      {product.badge && (
                        <span className="badge-editorial text-[var(--copper-on-dark)]">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="work-title font-serif text-[27px] leading-[1.06] tracking-[-0.03em] text-[var(--alabaster)] mb-2">
                      {product.name}
                    </h3>
                    <p className="eyebrow text-[var(--alabaster-muted)] mb-3">
                      {product.notes}
                    </p>
                    <p className="text-[15px] leading-[1.58] text-[var(--alabaster-muted)] mb-6">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-3 border-t border-[var(--line-light)]">
                    <span className="font-serif text-[28px] leading-none text-[var(--alabaster)]">
                      {product.price}
                    </span>
                    <a
                      href={buildProductReserveUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="seta text-[var(--alabaster)] border-[var(--line-light)] hover:text-[var(--copper-hover)] hover:border-[var(--copper-hover)]"
                    >
                      <span>{servicesPage.productsSection.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vales-Oferta da Casa (Alabastro) */}
      {showGifts && (
        <section
          className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
          data-surface="alabaster"
        >
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end pb-14 border-b border-[var(--line-dark)]">
              <div>
                <p className="eyebrow text-[var(--copper-dark)] mb-4">
                  {servicesPage.giftCards.eyebrow}
                </p>
                <h2 className="display-serif text-[clamp(38px,5vw,68px)] text-[var(--ink)]">
                  {servicesPage.giftCards.titleInk}{' '}
                  <span className="acento acento-light">
                    {servicesPage.giftCards.titleAlabaster}
                  </span>
                </h2>
              </div>

              <div className="space-y-3">
                <p className="text-[16px] leading-[1.68] text-[var(--ink)] max-w-[44ch]">
                  {servicesPage.giftCards.lead}
                </p>
                <p className="eyebrow text-[var(--muted)]">
                  {servicesPage.giftCards.validityNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
              {servicesPage.giftCards.tiers.map((tier) => (
                <article
                  key={tier.number}
                  className="py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="eyebrow text-[var(--copper-dark)]">
                        {tier.number}
                      </span>
                      {tier.badge && (
                        <span className="badge-editorial text-[var(--copper-dark)]">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[32px] leading-[1.06] tracking-[-0.03em] text-[var(--ink)] mb-3">
                      {tier.name}
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.62] text-[var(--muted)]">
                      {tier.includes}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-[var(--line-dark)] pt-5">
                    <span className="font-serif text-[36px] leading-none text-[var(--ink)]">
                      {tier.price}
                    </span>

                    <a
                      href={buildGiftOrderUrl(tier.name, tier.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="seta text-[var(--ink)] border-[var(--ink)] hover:text-[var(--copper-dark)] hover:border-[var(--copper-dark)]"
                    >
                      <span>{servicesPage.giftCards.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Faixa de Condições Práticas de Marcação */}
      <section
        className="w-full bg-[var(--stage)] text-[var(--alabaster)] py-14 md:py-16 border-b border-[var(--line-light)]"
        data-surface="stage"
      >
        <div className="container-editorial grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-light)]">
          {servicesPage.policiesStrip.map((policy) => (
            <div
              key={policy.number}
              className="py-6 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="eyebrow text-[var(--copper-on-dark)] mb-2">
                {policy.number}
              </p>
              <h3 className="font-serif text-[24px] leading-tight text-[var(--alabaster)] mb-2">
                {policy.title}
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[1.6] text-[var(--alabaster-muted)]">
                {policy.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
