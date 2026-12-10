import { type RefObject, useEffect, useRef, useState } from 'react';
import { type RouteId } from './useRouter';

const HIDE_AFTER_Y = 120;
const HYSTERESIS_PX = 4;

export function useNavbarVisibility(
  heroRef: RefObject<HTMLElement | null>,
  headerRef: RefObject<HTMLElement | null>,
  menuOpen: boolean,
  route: RouteId
) {
  const [isPastHero, setIsPastHero] = useState(route !== 'ritual');
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    setIsHidden(false);
    lastScrollYRef.current = window.scrollY;
  }, [route]);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      if (route !== 'ritual') {
        setIsPastHero(true);
      } else {
        const heroRect = heroRef.current?.getBoundingClientRect();
        const pastHero = heroRect
          ? heroRect.bottom <= 80
          : y > window.innerHeight * 0.85;
        setIsPastHero(pastHero);
      }

      if (menuOpen || y <= HIDE_AFTER_Y) {
        setIsHidden(false);
        lastScrollYRef.current = y;
        return;
      }

      const delta = y - lastScrollYRef.current;
      if (delta > HYSTERESIS_PX) {
        setIsHidden(true);
        lastScrollYRef.current = y;
      } else if (delta < -HYSTERESIS_PX) {
        setIsHidden(false);
        lastScrollYRef.current = y;
      }
    };

    lastScrollYRef.current = window.scrollY;
    update();

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    const headerEl = headerRef.current;
    const onFocusIn = () => setIsHidden(false);
    headerEl?.addEventListener('focusin', onFocusIn);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      headerEl?.removeEventListener('focusin', onFocusIn);
    };
  }, [headerRef, heroRef, menuOpen, route]);

  return { isPastHero, isHidden };
}
