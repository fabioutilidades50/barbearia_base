import { useEffect, useState } from 'react';
import { business } from '../config/business';
import { type CookieConsentState } from '../hooks/useCookieConsent';
import { type RouteId, routeToPath } from '../hooks/useRouter';

interface CookieBannerProps {
  consent: CookieConsentState;
  preferencesOpen: boolean;
  onAcceptAll: () => void;
  onAcceptEssential: () => void;
  onSavePreferences: (externalMedia: boolean) => void;
  onClosePreferences: () => void;
  onNavigate: (next: RouteId) => void;
}

export function CookieBanner({
  consent,
  preferencesOpen,
  onAcceptAll,
  onAcceptEssential,
  onSavePreferences,
  onClosePreferences,
  onNavigate,
}: CookieBannerProps) {
  const [showDetails, setShowDetails] = useState(preferencesOpen);
  const [externalChoice, setExternalChoice] = useState(consent.externalMedia);

  useEffect(() => {
    setShowDetails(preferencesOpen);
    setExternalChoice(consent.externalMedia);
  }, [preferencesOpen, consent.externalMedia]);

  if (consent.decided && !preferencesOpen) {
    return null;
  }

  const { cookieBanner } = business.legal;

  return (
    <aside
      aria-label={cookieBanner.eyebrow}
      data-surface="obsidian"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--copper)] bg-[var(--obsidian)] text-[var(--alabaster)]"
    >
      <div className="container-editorial py-5 md:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[66ch]">
            <p className="eyebrow text-[var(--copper-on-dark)] mb-2">
              {cookieBanner.eyebrow}
            </p>
            <p className="font-serif text-[22px] leading-tight text-[var(--alabaster)] mb-1.5">
              {cookieBanner.title}
            </p>
            <p className="text-[14px] leading-[1.6] text-[var(--alabaster-muted)]">
              {cookieBanner.description}{' '}
              <a
                href={routeToPath('cookies')}
                onClick={(e) => {
                  e.preventDefault();
                  onClosePreferences();
                  onNavigate('cookies');
                }}
                className="underline underline-offset-4 text-[var(--alabaster)] hover:text-[var(--copper-on-dark)] transition-colors duration-200"
              >
                {cookieBanner.policyLinkLabel}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onAcceptEssential}
              className="btn btn-outline-light !py-[12px] !px-[16px] !gap-[18px] hover:!gap-[24px]"
            >
              <span>{cookieBanner.essentialOnlyLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              aria-expanded={showDetails}
              className="btn btn-outline-light !py-[12px] !px-[16px] !gap-[18px] hover:!gap-[24px]"
            >
              <span>{cookieBanner.settingsLabel}</span>
            </button>

            <button
              type="button"
              onClick={onAcceptAll}
              className="btn btn-copper !py-[12px] !px-[18px] !gap-[20px] hover:!gap-[28px]"
            >
              <span>{cookieBanner.acceptAllLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-6 border-t border-[var(--line-light)] pt-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
              <div className="border border-[var(--line-light)] p-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="eyebrow text-[var(--alabaster)]">
                    {cookieBanner.categories.essentialTitle}
                  </p>
                  <span className="badge-editorial text-[var(--copper-on-dark)]">
                    {cookieBanner.categories.essentialStatus}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.55] text-[var(--alabaster-muted)]">
                  {cookieBanner.categories.essentialDesc}
                </p>
              </div>

              <div className="border border-[var(--line-light)] p-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="eyebrow text-[var(--alabaster)]">
                    {cookieBanner.categories.externalTitle}
                  </p>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={externalChoice}
                    onClick={() => setExternalChoice((prev) => !prev)}
                    className={`badge-editorial cursor-pointer transition-colors duration-200 ${
                      externalChoice
                        ? 'bg-[var(--copper)] border-[var(--copper)] text-[var(--alabaster)]'
                        : 'text-[var(--alabaster-muted)] border-[var(--line-light)]'
                    }`}
                  >
                    {externalChoice
                      ? cookieBanner.categories.externalActiveLabel
                      : cookieBanner.categories.externalInactiveLabel}
                  </button>
                </div>
                <p className="text-[14px] leading-[1.55] text-[var(--alabaster-muted)]">
                  {cookieBanner.categories.externalDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {preferencesOpen && (
                <button
                  type="button"
                  onClick={onClosePreferences}
                  className="btn btn-outline-light !py-[11px] !px-[16px] !gap-[16px]"
                >
                  <span>{cookieBanner.closeLabel}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onSavePreferences(externalChoice)}
                className="btn btn-copper !py-[11px] !px-[18px] !gap-[20px] hover:!gap-[28px]"
              >
                <span>{cookieBanner.saveLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
