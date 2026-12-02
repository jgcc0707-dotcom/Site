import type { OpeningPeriod, Weekday } from './types';

export const weekdays = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const toMin = (h: string) => +h.slice(0, 2) * 60 + +h.slice(3, 5);

/** Data/hora atual no fuso de Brasília. */
export function nowBR(d = new Date()) {
  return new Date(d.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
}

/** Aberto agora? Considera períodos que passam da meia-noite. */
export function openStatus(hours: OpeningPeriod[], d = nowBR()) {
  const day = d.getDay() as Weekday;
  const m = d.getHours() * 60 + d.getMinutes();
  const prev = ((day + 6) % 7) as Weekday;
  for (const p of hours) {
    const o = toMin(p.opens);
    const c = toMin(p.closes);
    const overnight = c <= o;
    if (p.weekday === day && m >= o && (overnight || m < c)) return { open: true, text: `Aberto agora · até ${p.closes}` };
    if (overnight && p.weekday === prev && m < c) return { open: true, text: `Aberto agora · até ${p.closes}` };
  }
  if (!hours.length) return { open: false, text: 'Horário não informado' };
  for (let k = 0; k < 8; k++) {
    const wd = ((day + k) % 7) as Weekday;
    const list = hours.filter((p) => p.weekday === wd).sort((a, b) => toMin(a.opens) - toMin(b.opens));
    for (const p of list) {
      if (k === 0 && toMin(p.opens) <= m) continue;
      const when = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : weekdays[wd].toLowerCase();
      return { open: false, text: `Fechado · abre ${when} às ${p.opens}` };
    }
  }
  return { open: false, text: 'Fechado' };
}

export function hoursFor(hours: OpeningPeriod[], wd: number) {
  return hours.filter((p) => p.weekday === wd).sort((a, b) => toMin(a.opens) - toMin(b.opens));
}
