import { business, type LegalRouteId } from '../config/business';
import { type RouteId, routeToPath } from '../hooks/useRouter';

interface LegalPageProps {
  route: LegalRouteId;
  onNavigate: (next: RouteId) => void;
  onOpenCookiePreferences: () => void;
}

const LEGAL_TABS: LegalRouteId[] = [
  'termos',
  'privacidade',
  'cookies',
  'litigios',
];

export function LegalPage({
  route,
  onNavigate,
  onOpenCookiePreferences,
}: LegalPageProps) {
  const doc = business.legal.pages[route];
  const { entity, links } = business.legal;

  return (
    <div className="pt-[72px]">
      <section
        className="w-full bg-[var(--stage)] text-[var(--alabaster)] pt-16 md:pt-24 pb-12 border-b border-[var(--line-light)]"
        data-surface="stage"
      >
        <div className="container-editorial">
          <div className="pb-10 border-b border-[var(--line-light)]">
            <p className="eyebrow text-[var(--copper-on-dark)] mb-4">
              {doc.eyebrow}
            </p>
            <h1 className="display-serif text-[clamp(42px,5.6vw,78px)] text-[var(--alabaster)] mb-5">
              {doc.titlePrefix}{' '}
              <span className="acento acento-dark">{doc.titleAccent}</span>
            </h1>
            <p className="max-w-[60ch] text-[16px] md:text-[17px] leading-[1.68] text-[var(--alabaster-muted)]">
              {doc.summary}
            </p>
          </div>

          <nav
            aria-label={business.footer.legalBarEyebrow}
            className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-8"
          >
            {LEGAL_TABS.map((tabRoute) => {
              const isActive = tabRoute === route;
              return (
                <a
                  key={tabRoute}
                  href={routeToPath(tabRoute)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(tabRoute);
                  }}
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className={`filter-tab ${
                    isActive
                      ? 'text-[var(--alabaster)]'
                      : 'text-[var(--alabaster-muted)] hover:text-[var(--alabaster)]'
                  }`}
                >
                  {isActive && <span className="step-dot" aria-hidden="true" />}
                  <span>{business.legal.pages[tabRoute].tabLabel}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <section
        className="section-band w-full bg-[var(--alabaster)] text-[var(--ink)] border-b border-[var(--line-dark)]"
        data-surface="alabaster"
      >
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-[0.85fr_1.45fr] gap-12 lg:gap-16 items-start">
          {/* Tabela de identificação da entidade exigida pelo DL 7/2004 e RGPD */}
          <aside className="border-t border-[var(--ink)]">
            <dl className="divide-y divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.legalName}
                </dt>
                <dd className="font-serif text-[22px] leading-tight text-[var(--ink)]">
                  {entity.legalName}
                </dd>
              </div>
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.nif}
                </dt>
                <dd className="text-[16px] text-[var(--ink)]">{entity.nif}</dd>
              </div>
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.cae}
                </dt>
                <dd className="text-[15px] text-[var(--ink)]">{entity.cae}</dd>
              </div>
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.address}
                </dt>
                <dd className="text-[15px] text-[var(--ink)]">
                  {entity.registeredAddress}
                </dd>
              </div>
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.email}
                </dt>
                <dd>
                  <a
                    href={`mailto:${entity.contactEmail}`}
                    className="text-[15px] underline underline-offset-4 text-[var(--copper-dark)] hover:text-[var(--ink)]"
                  >
                    {entity.contactEmail}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="eyebrow text-[var(--muted)] mb-1">
                  {entity.labels.updated}
                </dt>
                <dd className="eyebrow text-[var(--ink)]">{entity.lastUpdated}</dd>
              </div>
            </dl>
          </aside>

          {/* Cláusulas numeradas */}
          <div className="max-w-[72ch]">
            <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {doc.clauses.map((clause) => (
                <article key={clause.number} className="py-8">
                  <p className="eyebrow text-[var(--copper-dark)] mb-3">
                    {clause.number}
                  </p>
                  <h2 className="font-serif text-[32px] leading-[1.08] tracking-[-0.03em] text-[var(--ink)] mb-4">
                    {clause.heading}
                  </h2>
                  <div className="space-y-4 text-[16px] leading-[1.72] text-[var(--ink)]">
                    {clause.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {route === 'cookies' && (
              <div className="pt-8">
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="btn btn-copper"
                >
                  <span>{business.legal.cookiesManageCta}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}

            {/* Links oficiais relevantes em Portugal */}
            <div className="mt-12 border-t border-[var(--ink)] pt-8">
              <p className="eyebrow text-[var(--muted)] mb-5">
                {business.legal.ralSectionLabel}
              </p>
              <ul className="divide-y divide-[var(--line-dark)] border-b border-[var(--line-dark)]">
                <li className="py-3.5 flex items-center justify-between gap-4">
                  <a
                    href={links.complaintsBookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[23px] text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
                  >
                    {links.complaintsBookLabel}
                  </a>
                  <span aria-hidden="true" className="eyebrow text-[var(--copper-dark)]">
                    ↗
                  </span>
                </li>
                <li className="py-3.5 flex items-center justify-between gap-4">
                  <a
                    href={links.ralEntityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[23px] text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
                  >
                    {links.ralEntityName}
                  </a>
                  <span aria-hidden="true" className="eyebrow text-[var(--copper-dark)]">
                    ↗
                  </span>
                </li>
                <li className="py-3.5 flex items-center justify-between gap-4">
                  <a
                    href={links.cniaccUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[23px] text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
                  >
                    {links.cniaccLabel}
                  </a>
                  <span aria-hidden="true" className="eyebrow text-[var(--copper-dark)]">
                    ↗
                  </span>
                </li>
                <li className="py-3.5 flex items-center justify-between gap-4">
                  <a
                    href={links.cnpdUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[23px] text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
                  >
                    {links.cnpdLabel}
                  </a>
                  <span aria-hidden="true" className="eyebrow text-[var(--copper-dark)]">
                    ↗
                  </span>
                </li>
                <li className="py-3.5 flex items-center justify-between gap-4">
                  <a
                    href={links.consumerPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[23px] text-[var(--ink)] hover:text-[var(--copper-dark)] transition-colors duration-200"
                  >
                    {links.consumerPortalLabel}
                  </a>
                  <span aria-hidden="true" className="eyebrow text-[var(--copper-dark)]">
                    ↗
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
