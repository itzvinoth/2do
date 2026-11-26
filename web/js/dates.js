// Local calendar dates, kept as YYYY-MM-DD strings, and the periods habits
// repeat over: a day, a Monday-to-Sunday week, or a calendar month.

const pad = n => String(n).padStart(2, '0');
export const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

// The first day of the period that contains d.
export function periodStart(d, every) {
  if (every === 'week') return addDays(d, -((d.getDay() + 6) % 7));
  if (every === 'month') return new Date(d.getFullYear(), d.getMonth(), 1);
  return addDays(d, 0);
}

// The start of the period n periods after the one starting on d.
export function shiftPeriod(d, every, n) {
  if (every === 'week') return addDays(d, 7 * n);
  if (every === 'month') return new Date(d.getFullYear(), d.getMonth() + n, 1);
  return addDays(d, n);
}

// The starts of the last n periods, oldest first, ending with the current one.
export function recentPeriods(every, n) {
  const cur = periodStart(new Date(), every);
  return Array.from({ length: n }, (_, i) => shiftPeriod(cur, every, i - n + 1));
}
