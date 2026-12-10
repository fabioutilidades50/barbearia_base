import { useState } from 'react';
import { business } from '../config/business';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faq } = business;

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
      data-surface="alabaster"
    >
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-[0.85fr_1.35fr] gap-12 lg:gap-16 items-start">
        <div>
          <p className="eyebrow text-[var(--copper-dark)] mb-4">{faq.eyebrow}</p>
          <h2 className="display-serif text-[clamp(38px,4.6vw,62px)] text-[var(--ink)] mb-5">
            {faq.titlePrefix}{' '}
            <span className="acento acento-light">{faq.titleAccent}</span>
          </h2>
          <p className="text-[16px] leading-[1.68] text-[var(--muted)] max-w-[38ch]">
            {faq.lead}
          </p>
        </div>

        <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.number}`;
            const btnId = `faq-btn-${item.number}`;

            return (
              <div key={item.number}>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="w-full py-6 flex items-baseline justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="eyebrow text-[var(--copper-dark)] shrink-0">
                      {item.number}
                    </span>
                    <span className="font-serif text-[26px] md:text-[30px] leading-[1.12] tracking-[-0.025em] text-[var(--ink)] group-hover:text-[var(--copper-dark)] transition-colors duration-200">
                      {item.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="font-serif text-[28px] leading-none text-[var(--copper-dark)] shrink-0"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="pb-7 pl-9 md:pl-10 pr-6"
                  >
                    <p className="text-[15px] md:text-[16px] leading-[1.68] text-[var(--ink)] max-w-[60ch]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
