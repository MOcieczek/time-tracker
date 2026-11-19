const TIMEZONE = "Europe/Stockholm";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** A UTC instant's calendar date in the app's timezone, as YYYY-MM-DD. */
export function localDateIso(date: Date, timeZone: string = TIMEZONE): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Today's calendar date in the app's timezone, as YYYY-MM-DD. */
export function todayIso(timeZone: string = TIMEZONE): string {
  return localDateIso(new Date(), timeZone);
}

export function currentYearMonth(timeZone: string = TIMEZONE): {
  year: number;
  month: number;
} {
  const iso = todayIso(timeZone);
  return { year: Number(iso.slice(0, 4)), month: Number(iso.slice(5, 7)) };
}

/** The calendar year/month a UTC instant falls on in the given timezone. */
export function localYearMonth(
  date: Date,
  timeZone: string = TIMEZONE,
): { year: number; month: number } {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  return { year: Number(iso.slice(0, 4)), month: Number(iso.slice(5, 7)) };
}

export function formatYearMonth(year: number, month: number): string {
  return `${year}-${pad(month)}`;
}

export function monthBounds(
  year: number,
  month: number,
): { start: string; end: string } {
  const start = `${year}-${pad(month)}-01`;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const end = `${year}-${pad(month)}-${pad(lastDay)}`;
  return { start, end };
}

export function addMonths(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

export function formatMonthHeading(year: number, month: number): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + days);
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

export function formatDayHeading(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "UTC",
  }).format(date);
  const monthDay = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
  return `${weekday} ${monthDay}`;
}

export type CalendarDay = {
  iso: string;
  day: number;
  inMonth: boolean;
};

/** Monday-first day grid covering the full weeks of the given month. */
export function buildMonthGrid(year: number, month: number): CalendarDay[] {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const firstWeekday = (first.getUTCDay() + 6) % 7; // 0 = Monday
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const prevDaysInMonth = new Date(Date.UTC(year, month - 1, 0)).getUTCDate();

  const days: CalendarDay[] = [];

  for (let i = firstWeekday - 1; i >= 0; i--) {
    const day = prevDaysInMonth - i;
    const { year: y, month: m } = addMonths(year, month, -1);
    days.push({ iso: `${y}-${pad(m)}-${pad(day)}`, day, inMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push({ iso: `${year}-${pad(month)}-${pad(day)}`, day, inMonth: true });
  }

  while (days.length % 7 !== 0) {
    const nextIndex = days.length - (firstWeekday + daysInMonth);
    const day = nextIndex + 1;
    const { year: y, month: m } = addMonths(year, month, 1);
    days.push({ iso: `${y}-${pad(m)}-${pad(day)}`, day, inMonth: false });
  }

  return days;
}
