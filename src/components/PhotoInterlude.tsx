import { business } from '../config/business';

export function PhotoInterlude() {
  return (
    <section
      aria-label={business.interlude.imageAlt}
      className="relative w-full h-[clamp(360px,56vh,620px)] overflow-hidden bg-[var(--obsidian)] border-y border-[var(--line-light)]"
      data-surface="obsidian"
    >
      <img
        src={business.interlude.imageUrl}
        alt={business.interlude.imageAlt}
        className="h-full w-full object-cover object-center brightness-[0.8] contrast-[1.06] saturate-[0.82]"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(13,12,11,0.35)] via-transparent to-[rgba(13,12,11,0.65)]"
      />

      {/* Linha horizontal fina de 1px em cobre a 15% do fundo, alinhada à grelha */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[15%]">
        <div className="container-editorial">
          <div className="h-[1px] w-full bg-[var(--copper)]" />
          <p className="eyebrow mt-3 text-[var(--alabaster-muted)]">
            {business.interlude.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
