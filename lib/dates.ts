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

/** The calendar date as a local `Date`, which is what the date picker works with. */
export function isoToDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** The reverse of `isoToDate`. */
export function dateToIso(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** "10 December", with the year when it isn't the year of `todayIsoDate`. */
export function formatDayMonth(
  isoDate: string,
  todayIsoDate: string,
  monthStyle: "long" | "short" = "long",
): string {
  const sameYear = isoDate.slice(0, 4) === todayIsoDate.slice(0, 4);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: monthStyle,
    year: sameYear ? undefined : "numeric",
  }).format(isoToDate(isoDate));
}

/** "Today, 10 December", "Yesterday, 9 December", "Tuesday, 8 December". */
export function formatDayTitle(isoDate: string, todayIsoDate: string): string {
  const day =
    isoDate === todayIsoDate
      ? "Today"
      : isoDate === addDaysIso(todayIsoDate, -1)
        ? "Yesterday"
        : new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(isoToDate(isoDate));
  return `${day}, ${formatDayMonth(isoDate, todayIsoDate)}`;
}

/** When something last happened, like "today at 06:00" or "8 December at 06:00". */
export function formatWhen(date: Date, timeZone: string = TIMEZONE): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date);
  const day = localDateIso(date, timeZone);
  const today = todayIso(timeZone);
  const label =
    day === today
      ? "today"
      : day === addDaysIso(today, -1)
        ? "yesterday"
        : formatDayMonth(day, today);
  return `${label} at ${time}`;
}
