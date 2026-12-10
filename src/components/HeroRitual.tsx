import { type RefObject, useRef } from 'react';
import { business } from '../config/business';
import { useHeroScrub } from '../hooks/useHeroScrub';

interface HeroRitualProps {
  heroRef: RefObject<HTMLElement | null>;
  onOpenBooking: () => void;
}

export function HeroRitual({ heroRef, onOpenBooking }: HeroRitualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const phases = business.hero.phases;
  const { activeStep, jumpToStep } = useHeroScrub(heroRef, stageRef, phases.length);
  const currentPhase = phases[activeStep] ?? phases[0];

  const handleSkipToIntro = () => {
    const target = document.getElementById('apresentacao');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="ritual"
      ref={heroRef}
      aria-label={business.hero.ariaLabel}
      className="hero-track"
      data-surface="stage"
    >
      <div ref={stageRef} className="hero-stage flex flex-col justify-between pt-[72px]">
        <div className="hero-watermark" aria-hidden="true">
          {business.brand.watermarkLetter}
        </div>
        <div className="hero-ring" aria-hidden="true" />

        <div className="container-editorial relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr_0.82fr] items-center gap-6 lg:gap-10 py-6 md:py-8">
          <div className="relative min-h-[230px] sm:min-h-[250px] lg:min-h-[340px] flex items-center">
            {phases.map((phase, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={phase.id}
                  data-active={isActive}
                  aria-hidden={!isActive}
                  className="hero-phase-panel absolute inset-0 flex flex-col justify-center items-start"
                >
                  <p className="eyebrow text-[var(--copper-on-dark)] mb-3 md:mb-5">
                    {phase.id} · {phase.shortLabel}
                  </p>
                  <h1 className="display-serif text-[clamp(38px,5.6vw,78px)] text-[var(--alabaster)] mb-4 md:mb-6">
                    {phase.titlePrefix}{' '}
                    <span className="acento acento-dark block sm:inline">
                      {phase.titleAccent}
                    </span>
                  </h1>
                  <p className="max-w-[44ch] text-[15px] md:text-[17px] leading-[1.65] text-[var(--alabaster-muted)] mb-6 md:mb-8">
                    {phase.description}
                  </p>
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={onOpenBooking}
                    className="btn btn-copper"
                  >
                    <span>{business.booking.ctaHero}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[420px] aspect-[4/3] lg:aspect-[4/5] overflow-hidden border border-[var(--line-light)] bg-[var(--obsidian)]">
            {phases.map((phase, idx) => (
              <div
                key={phase.id}
                data-active={idx === activeStep}
                className="hero-photo-layer"
              >
                <img
                  src={phase.imageUrl}
                  alt={phase.imageAlt}
                  className="h-full w-full object-cover brightness-[0.9] contrast-[1.05] saturate-[0.86]"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-[var(--line-light)]"
            />
          </div>

          <div className="hidden lg:flex flex-col border-t border-[var(--line-light)]">
            <div className="border-b border-[var(--line-light)] py-4">
              <p className="eyebrow text-[var(--alabaster-muted)] mb-1">
                {currentPhase.meta.durationLabel}
              </p>
              <p className="font-serif text-[28px] leading-none text-[var(--alabaster)]">
                {currentPhase.meta.duration}
              </p>
            </div>
            <div className="border-b border-[var(--line-light)] py-4">
              <p className="eyebrow text-[var(--alabaster-muted)] mb-1">
                {currentPhase.meta.techniqueLabel}
              </p>
              <p className="text-[15px] leading-[1.5] text-[var(--alabaster)]">
                {currentPhase.meta.technique}
              </p>
            </div>
            <div className="border-b border-[var(--line-light)] py-4">
              <p className="eyebrow text-[var(--alabaster-muted)] mb-1">
                {currentPhase.meta.toolsLabel}
              </p>
              <p className="text-[15px] leading-[1.5] text-[var(--alabaster-muted)]">
                {currentPhase.meta.tools}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-[var(--line-light)] bg-[rgba(13,12,11,0.45)]">
          <div className="w-full bg-[var(--line-light)] h-[1px]">
            <div className="hero-progress-bar w-full" />
          </div>
          <div className="container-editorial flex items-center justify-between gap-4 py-3.5 md:py-4">
            <nav
              aria-label={business.hero.stepNavLabel}
              className="flex flex-wrap items-center gap-4 sm:gap-7"
            >
              {phases.map((phase, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => jumpToStep(idx)}
                    className={`inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[var(--alabaster)] font-medium'
                        : 'text-[var(--alabaster-muted)] hover:text-[var(--alabaster)]'
                    }`}
                  >
                    {isActive && <span className="step-dot" aria-hidden="true" />}
                    <span>{phase.id}</span>
                    <span className="hidden sm:inline">{phase.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleSkipToIntro}
              className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--alabaster-muted)] transition-colors duration-200 hover:text-[var(--copper-hover)] cursor-pointer"
            >
              <span>{business.hero.skipLabel}</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
