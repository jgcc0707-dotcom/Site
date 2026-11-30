import { site, weekdayNames, type OpeningPeriod } from '@/config/site';

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

/** Retorna true/false se houver horários configurados; null quando não há dados. */
export function isOpenAt(date: Date, periods: OpeningPeriod[] = site.openingHours): boolean | null {
  if (!periods.length) return null;
  const day = date.getDay();
  const now = date.getHours() * 60 + date.getMinutes();
  return periods.some((p) => {
    const open = toMinutes(p.opens);
    const close = toMinutes(p.closes);
    const overnight = close <= open;
    if (p.days.includes(day as never) && now >= open && (overnight || now < close)) return true;
    // período que começou no dia anterior e atravessa a meia-noite
    const prev = (day + 6) % 7;
    return overnight && p.days.includes(prev as never) && now < close;
  });
}

export interface DayHours {
  day: number;
  name: string;
  ranges: string[];
}

export function weeklyHours(periods: OpeningPeriod[] = site.openingHours): DayHours[] {
  const order = [1, 2, 3, 4, 5, 6, 0];
  return order.map((day) => ({
    day,
    name: weekdayNames[day],
    ranges: periods
      .filter((p) => p.days.includes(day as never))
      .map((p) => `${p.opens.replace(':', 'h')} – ${p.closes.replace(':', 'h')}`),
  }));
}
