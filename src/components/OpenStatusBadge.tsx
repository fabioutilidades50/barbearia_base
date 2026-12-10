import { useEffect, useState } from 'react';
import { business } from '../config/business';
import { getOpenStatus, type OpenStatusResult } from '../utils/openStatus';

interface OpenStatusBadgeProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function OpenStatusBadge({
  variant = 'dark',
  compact = false,
}: OpenStatusBadgeProps) {
  const [status, setStatus] = useState<OpenStatusResult>(() =>
    getOpenStatus(
      business.location.schedule,
      business.location.timezone,
      business.location.openStatusLabels
    )
  );

  useEffect(() => {
    const refresh = () => {
      setStatus(
        getOpenStatus(
          business.location.schedule,
          business.location.timezone,
          business.location.openStatusLabels
        )
      );
    };

    refresh();
    const timerId = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(timerId);
  }, []);

  const primaryColor =
    variant === 'dark' ? 'text-[var(--alabaster)]' : 'text-[var(--ink)]';
  const secondaryColor =
    variant === 'dark' ? 'text-[var(--alabaster-muted)]' : 'text-[var(--muted)]';
  const dotClass = status.isOpen
    ? variant === 'dark'
      ? 'bg-[var(--copper-on-dark)]'
      : 'bg-[var(--copper-dark)]'
    : variant === 'dark'
      ? 'bg-[var(--alabaster-muted)]'
      : 'bg-[var(--muted)]';

  return (
    <div
      className="inline-flex items-center gap-2.5"
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`step-dot ${dotClass}`}
      />
      <span className={`eyebrow ${primaryColor}`}>{status.statusText}</span>
      {!compact && status.detailText && (
        <span className={`eyebrow ${secondaryColor}`}>· {status.detailText}</span>
      )}
    </div>
  );
}
