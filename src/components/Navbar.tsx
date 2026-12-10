import { type MouseEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { business } from '../config/business';
import { useNavbarVisibility } from '../hooks/useNavbarVisibility';
import { type RouteId, routeToPath } from '../hooks/useRouter';
import { OpenStatusBadge } from './OpenStatusBadge';

interface NavbarProps {
  route: RouteId;
  onNavigate: (next: RouteId) => void;
  onOpenBooking: () => void;
  heroRef: RefObject<HTMLElement | null>;
}

export function Navbar({
  route,
  onNavigate,
  onOpenBooking,
  heroRef,
}: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isPastHero, isHidden } = useNavbarVisibility(
    heroRef,
    headerRef,
    menuOpen,
    route
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetRoute: RouteId
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(targetRoute);
  };

  const navClasses = [
    'site-nav',
    isPastHero || menuOpen ? 'is-scrolled' : '',
    isHidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={navClasses} data-surface="obsidian">
      <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a
            href={routeToPath('ritual')}
            onClick={(e) => handleLinkClick(e, 'ritual')}
            className="font-serif text-[18px] sm:text-[21px] whitespace-nowrap tracking-[-0.03em] text-[var(--alabaster)] transition-colors duration-200 hover:text-[var(--copper-hover)]"
          >
            {business.brand.name}
          </a>

          <div className="hidden xl:flex border-l border-[var(--line-light)] pl-5">
            <OpenStatusBadge variant="dark" compact />
          </div>
        </div>

        <nav
          aria-label={business.footer.navEyebrow}
          className="hidden md:flex items-center gap-8"
        >
          {business.navigation.items.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.route}
                href={routeToPath(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn btn-outline-light !py-[11px] !px-[16px] !gap-[22px] hover:!gap-[30px]"
          >
            <span>{business.navigation.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            className="md:hidden inline-flex h-[38px] items-center justify-center border border-[var(--line-light)] px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--alabaster)] transition-colors duration-200 hover:border-[var(--copper)] cursor-pointer"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              menuOpen
                ? business.navigation.menuCloseLabel
                : business.navigation.menuOpenLabel
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '×' : '≡'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label={business.footer.navEyebrow}
          className="md:hidden border-t border-[var(--line-light)] bg-[var(--obsidian)]"
        >
          <div className="container-editorial flex flex-col divide-y divide-[var(--line-light)]">
            <div className="py-3.5">
              <OpenStatusBadge variant="dark" />
            </div>

            {business.navigation.items.map((item) => {
              const isActive = route === item.route;
              return (
                <a
                  key={item.route}
                  href={routeToPath(item.route)}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between py-4 text-[12px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--copper-on-dark)] font-medium'
                      : 'text-[var(--alabaster)] hover:text-[var(--copper-hover)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {isActive && <span className="step-dot" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--copper-hover)]">
                    →
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
