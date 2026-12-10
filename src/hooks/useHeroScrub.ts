import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';

const DAMPING = 0.14;
const EPSILON = 0.0004;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function useHeroScrub(
  trackRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  totalSteps: number
) {
  const [activeStep, setActiveStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pCurrentRef = useRef(0);
  const pTargetRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const activeStepRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMedia = () => setReducedMotion(media.matches);
    syncMedia();
    media.addEventListener('change', syncMedia);
    return () => media.removeEventListener('change', syncMedia);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (reducedMotion) {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      stage.style.setProperty('--p', '0');
      return;
    }

    const computeTarget = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    const tick = () => {
      const stageEl = stageRef.current;
      if (!stageEl) {
        rafIdRef.current = null;
        return;
      }

      const diff = pTargetRef.current - pCurrentRef.current;
      if (Math.abs(diff) < EPSILON) {
        pCurrentRef.current = pTargetRef.current;
        rafIdRef.current = null;
      } else {
        pCurrentRef.current += diff * DAMPING;
        rafIdRef.current = requestAnimationFrame(tick);
      }

      stageEl.style.setProperty('--p', pCurrentRef.current.toFixed(4));

      const nextStep = Math.min(
        totalSteps - 1,
        Math.floor(pCurrentRef.current * totalSteps)
      );
      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveStep(nextStep);
      }
    };

    const onScrollOrResize = () => {
      pTargetRef.current = computeTarget();
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    pTargetRef.current = computeTarget();
    pCurrentRef.current = pTargetRef.current;
    stage.style.setProperty('--p', pCurrentRef.current.toFixed(4));
    const initialStep = Math.min(
      totalSteps - 1,
      Math.floor(pCurrentRef.current * totalSteps)
    );
    activeStepRef.current = initialStep;
    setActiveStep(initialStep);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [reducedMotion, stageRef, totalSteps, trackRef]);

  const jumpToStep = useCallback(
    (index: number) => {
      const clampedIndex = Math.max(0, Math.min(totalSteps - 1, index));

      if (reducedMotion) {
        activeStepRef.current = clampedIndex;
        setActiveStep(clampedIndex);
        stageRef.current?.style.setProperty(
          '--p',
          ((clampedIndex + 1) / totalSteps).toFixed(4)
        );
        return;
      }

      const track = trackRef.current;
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetProgress = (clampedIndex + 0.12) / totalSteps;
      window.scrollTo({
        top: trackTop + targetProgress * scrollable,
        behavior: 'smooth',
      });
    },
    [reducedMotion, stageRef, totalSteps, trackRef]
  );

  return { activeStep, reducedMotion, jumpToStep };
}
