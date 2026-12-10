import { type MouseEvent } from 'react';
import { business, type LegalRouteId } from '../config/business';
import { type RouteId, routeToPath } from '../hooks/useRouter';

interface FooterProps {
  onNavigate: (next: RouteId) => void;
  onOpenCookiePreferences: () => void;
}

const LEGAL_ROUTES: LegalRouteId[] = [
  'termos',
  'privacidade',
  'cookies',
  'litigios',
];

export function Footer({ onNavigate, onOpenCookiePreferences }: FooterProps) {
  const year = new Date().getFullYear();

  const handleNav = (
    event: MouseEvent<HTMLAnchorElement>,
    targetRoute: RouteId
  ) => {
    event.preventDefault();
    onNavigate(targetRoute);
  };

  return (
    <footer
      className="w-full bg-[var(--obsidian)] text-[var(--alabaster)] pt-[clamp(72px,9vw,128px)] pb-24 md:pb-10"
      data-surface="obsidian"
    >
      <div className="container-editorial">
        {/* 3 colunas editoriais divididas por hairlines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pb-16 md:pb-20 border-b border-[var(--line-light)]">
          <div>
            <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
              {business.footer.inviteEyebrow}
            </p>
            <p className="text-[16px] leading-[1.65] text-[var(--alabaster-muted)] max-w-[34ch] mb-6">
              {business.footer.inviteText}
            </p>
            <div className="flex flex-col items-start gap-2">
              <a
                href={business.contact.phoneHref}
                className="font-serif text-[24px] leading-tight text-[var(--alabaster)] hover:text-[var(--copper-hover)] transition-colors duration-200"
              >
                {business.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.contact.email}`}
                className="text-[15px] text-[var(--alabaster-muted)] hover:text-[var(--alabaster)] transition-colors duration-200"
              >
                {business.contact.email}
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
              {business.footer.navEyebrow}
            </p>
            <ul className="flex flex-col gap-2">
              {business.navigation.items.map((item) => (
                <li key={item.route}>
                  <a
                    href={routeToPath(item.route)}
                    onClick={(e) => handleNav(e, item.route)}
                    className="font-serif text-[28px] md:text-[32px] leading-[1.15] text-[var(--alabaster)] hover:text-[var(--copper-hover)] transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
              {business.footer.addressEyebrow}
            </p>
            <p className="font-serif text-[24px] leading-[1.2] text-[var(--alabaster)]">
              {business.location.street}
            </p>
            <p className="font-serif text-[24px] leading-[1.2] text-[var(--alabaster)] mb-3">
              {business.location.postalCity}
            </p>
            <p className="eyebrow text-[var(--alabaster-muted)] mb-6">
              {business.location.coordinatesLabel}
            </p>
            <a
              href={business.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="seta text-[var(--alabaster)] border-[var(--line-light)] hover:text-[var(--copper-hover)] hover:border-[var(--copper-hover)]"
            >
              <span>{business.contact.instagramHandle}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Wordmark monumental sobre linha 1px */}
        <div className="pt-10 md:pt-14">
          <div className="footer-wordmark" aria-hidden="true">
            {business.brand.wordmark}
          </div>
        </div>

        {/* Barra de conformidade legal em Portugal (Termos, RGPD, Cookies, RAL, Livro de Reclamações) */}
        <div className="border-b border-[var(--line-light)] py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="eyebrow text-[var(--alabaster-muted)]">
            {business.footer.legalBarEyebrow}
          </p>

          <nav
            aria-label={business.footer.legalBarEyebrow}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.18em]"
          >
            {LEGAL_ROUTES.map((legalRoute) => (
              <a
                key={legalRoute}
                href={routeToPath(legalRoute)}
                onClick={(e) => handleNav(e, legalRoute)}
                className="text-[var(--alabaster-muted)] hover:text-[var(--copper-on-dark)] transition-colors duration-200"
              >
                {business.legal.pages[legalRoute].tabLabel}
              </a>
            ))}

            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--alabaster-muted)] hover:text-[var(--copper-on-dark)] transition-colors duration-200 cursor-pointer"
            >
              {business.legal.cookieBanner.manageFooterLabel}
            </button>

            <a
              href={business.legal.links.complaintsBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--copper-on-dark)] hover:text-[var(--alabaster)] transition-colors duration-200"
            >
              {business.legal.links.complaintsBookLabel} ↗
            </a>
          </nav>
        </div>

        {/* Identificação fiscal e copyright */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-6 text-[11px] uppercase tracking-[0.16em] text-[var(--alabaster-muted)]">
          <p>
            © {year} {business.legal.entity.legalName} ·{' '}
            {business.legal.entity.labels.nif}: {business.legal.entity.nif}
          </p>
          <p>
            {business.legal.entity.vatNote} · {business.brand.copyrightNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
