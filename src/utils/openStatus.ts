export interface DailyScheduleEntry {
  dayOfWeek: number;
  schemaDay: string;
  ptLabel: string;
  open: string | null;
  close: string | null;
}

export interface OpenStatusLabels {
  openNow: string;
  closedNow: string;
  closesAtPrefix: string;
  opensTodayPrefix: string;
  opensTomorrowPrefix: string;
  opensOnPrefix: string;
  atConnector: string;
}

export interface OpenStatusResult {
  isOpen: boolean;
  statusText: string;
  detailText: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function getOpenStatus(
  schedule: DailyScheduleEntry[],
  timezone: string,
  labels: OpenStatusLabels,
  now: Date = new Date()
): OpenStatusResult {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const currentDay = WEEKDAY_MAP[weekdayPart] ?? 0;
  const nowMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;

  const byDay = new Map<number, DailyScheduleEntry>();
  for (const entry of schedule) {
    byDay.set(entry.dayOfWeek, entry);
  }

  const today = byDay.get(currentDay);
  if (today?.open && today?.close) {
    const openMin = parseMinutes(today.open);
    const closeMin = parseMinutes(today.close);

    if (nowMinutes >= openMin && nowMinutes < closeMin) {
      return {
        isOpen: true,
        statusText: labels.openNow,
        detailText: `${labels.closesAtPrefix} ${today.close}`,
      };
    }

    if (nowMinutes < openMin) {
      return {
        isOpen: false,
        statusText: labels.closedNow,
        detailText: `${labels.opensTodayPrefix} ${today.open}`,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (currentDay + offset) % 7;
    const candidate = byDay.get(nextDay);
    if (candidate?.open && candidate?.close) {
      const detailText =
        offset === 1
          ? `${labels.opensTomorrowPrefix} ${candidate.open}`
          : `${labels.opensOnPrefix} ${candidate.ptLabel} ${labels.atConnector} ${candidate.open}`;
      return {
        isOpen: false,
        statusText: labels.closedNow,
        detailText,
      };
    }
  }

  return {
    isOpen: false,
    statusText: labels.closedNow,
    detailText: '',
  };
}
