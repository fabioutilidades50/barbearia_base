import { business } from '../config/business';

export function ReviewsSection() {
  const { reviews } = business;

  return (
    <section
      className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
      data-surface="alabaster"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end pb-12 md:pb-16 border-b border-[var(--line-dark)]">
          <div>
            <p className="eyebrow text-[var(--copper-dark)] mb-4">
              {reviews.eyebrow}
            </p>
            <h2 className="display-serif text-[clamp(38px,5vw,68px)] text-[var(--ink)]">
              {reviews.titlePrefix}{' '}
              <span className="acento acento-light">{reviews.titleAccent}</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 lg:justify-end">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-[52px] leading-none tracking-[-0.04em] text-[var(--ink)]">
                {reviews.ratingValue.toFixed(1)}
              </span>
              <div>
                <p
                  className="text-[14px] tracking-[0.18em] text-[var(--copper-dark)]"
                  aria-label={`${reviews.ratingValue} / 5`}
                >
                  ★★★★★
                </p>
                <p className="eyebrow text-[var(--muted)] mt-1">
                  {reviews.ratingSummaryLabel}
                </p>
              </div>
            </div>

            <a
              href={reviews.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="seta self-start sm:self-end text-[var(--ink)] border-[var(--ink)] hover:text-[var(--copper-dark)] hover:border-[var(--copper-dark)]"
            >
              <span>{reviews.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
          {reviews.items.map((item) => (
            <blockquote
              key={item.author}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="eyebrow text-[var(--copper-dark)]">
                    {item.service}
                  </span>
                  <span
                    className="text-[12px] tracking-[0.16em] text-[var(--copper-dark)]"
                    aria-hidden="true"
                  >
                    {'★'.repeat(item.rating)}
                  </span>
                </div>

                <p className="font-serif text-[25px] md:text-[27px] leading-[1.22] tracking-[-0.02em] text-[var(--ink)]">
                  “{item.quote}”
                </p>
              </div>

              <footer className="flex items-baseline justify-between gap-3 border-t border-[var(--line-dark)] pt-4">
                <cite className="not-italic font-medium text-[14px] uppercase tracking-[0.16em] text-[var(--ink)]">
                  {item.author}
                </cite>
                <span className="eyebrow text-[var(--muted)]">{item.date}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
