import { useCallback, useState } from 'react';

export interface CookieConsentState {
  essential: true;
  externalMedia: boolean;
  decided: boolean;
  updatedAt: string | null;
}

const STORAGE_KEY = 'barbearia_cookie_consent_v1';

const DEFAULT_CONSENT: CookieConsentState = {
  essential: true,
  externalMedia: false,
  decided: false,
  updatedAt: null,
};

function readStoredConsent(): CookieConsentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONSENT;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    return {
      essential: true,
      externalMedia: Boolean(parsed.externalMedia),
      decided: Boolean(parsed.decided),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
    };
  } catch {
    return DEFAULT_CONSENT;
  }
}

function writeStoredConsent(state: CookieConsentState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage unavailability (private browsing / restricted storage)
  }
}

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsentState>(readStoredConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const commit = useCallback((externalMedia: boolean) => {
    const next: CookieConsentState = {
      essential: true,
      externalMedia,
      decided: true,
      updatedAt: new Date().toISOString(),
    };
    writeStoredConsent(next);
    setConsent(next);
    setPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => commit(true), [commit]);
  const acceptEssentialOnly = useCallback(() => commit(false), [commit]);
  const savePreferences = useCallback(
    (externalMedia: boolean) => commit(externalMedia),
    [commit]
  );
  const enableExternalMedia = useCallback(() => commit(true), [commit]);
  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  return {
    consent,
    preferencesOpen,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    enableExternalMedia,
    openPreferences,
    closePreferences,
  };
}
