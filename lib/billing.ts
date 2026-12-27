import type { Tables } from "@/lib/database.types";
import { monthBounds } from "@/lib/dates";

export type Client = Tables<"clients">;

const FRACTION_DIGITS: Record<string, number> = {
  SEK: 2,
  EUR: 2,
  USD: 2,
  GBP: 2,
};

/** hours * hourly_rate_minor, rounded half-up to the nearest minor unit. */
export function hourlyAmountMinor(hours: number, rateMinor: number): number {
  return Math.round(hours * rateMinor);
}

/**
 * How much of a given month a client should be billed for, based on their
 * start and (optional) end date: half for each half of the month (days 1-15
 * and 16 onward) they were a client during. So 0 before they've started or
 * after they've ended, 0.5 when they start on day 16 or later or end on day
 * 15 or earlier, and 1 otherwise. Both dates are inclusive.
 */
export function monthActivityFraction(
  client: Client,
  year: number,
  month: number,
): 0 | 0.5 | 1 {
  const { start, end } = monthBounds(year, month);
  if (client.start_date > end) return 0;
  if (client.end_date && client.end_date < start) return 0;
  const midMonth = `${start.slice(0, 8)}15`;
  const inFirstHalf = client.start_date <= midMonth;
  const inSecondHalf = !client.end_date || client.end_date > midMonth;
  return inFirstHalf && inSecondHalf ? 1 : 0.5;
}

/** Whether a client has ended before the given day (their end date still counts). */
export function hasEndedBy(client: Client, dateIso: string): boolean {
  return Boolean(client.end_date && client.end_date < dateIso);
}

export type CalendarHoursInput = {
  occurrence_start: string;
  occurrence_end: string;
  hours: number;
  hours_edited: boolean;
  excluded: boolean;
};

/**
 * Non-excluded calendar hours for one client in one month, with overlapping
 * occurrences merged to clock time once. An edited (`hours_edited`) row is a
 * user-stated correction, not a clock-time measurement, so it's summed
 * directly instead of being merged by interval.
 */
export function sumCalendarHours(events: CalendarHoursInput[]): number {
  const active = events.filter((e) => !e.excluded);
  const edited = active.filter((e) => e.hours_edited);
  const measured = active.filter((e) => !e.hours_edited);

  const editedTotal = edited.reduce((sum, e) => sum + e.hours, 0);

  const intervals = measured
    .map((e) => ({
      start: new Date(e.occurrence_start).getTime(),
      end: new Date(e.occurrence_end).getTime(),
    }))
    .sort((a, b) => a.start - b.start);

  let mergedMs = 0;
  let current: { start: number; end: number } | null = null;
  for (const interval of intervals) {
    if (!current) {
      current = { ...interval };
      continue;
    }
    if (interval.start <= current.end) {
      current.end = Math.max(current.end, interval.end);
    } else {
      mergedMs += current.end - current.start;
      current = { ...interval };
    }
  }
  if (current) mergedMs += current.end - current.start;

  return editedTotal + mergedMs / 3_600_000;
}

export function computeClientAmountMinor(
  client: Client,
  hoursThisMonth: number,
  calendarHours: number,
  year: number,
  month: number,
): number {
  const fraction = monthActivityFraction(client, year, month);
  if (fraction === 0) return 0;
  const totalHours = hoursThisMonth + calendarHours;

  switch (client.billing_model) {
    case "hourly":
      return hourlyAmountMinor(totalHours, client.hourly_rate_minor ?? 0);
    case "retainer":
      return Math.round((client.monthly_retainer_minor ?? 0) * fraction);
    case "retainer_plus_hours": {
      const overageHours = Math.max(
        0,
        totalHours - (client.included_hours ?? 0),
      );
      return (
        Math.round((client.monthly_retainer_minor ?? 0) * fraction) +
        hourlyAmountMinor(overageHours, client.hourly_rate_minor ?? 0)
      );
    }
    default:
      return 0;
  }
}

export function formatMoney(minor: number, currency: string): string {
  const digits = FRACTION_DIGITS[currency] ?? 2;
  const major = minor / 10 ** digits;
  const locale = currency === "USD" || currency === "GBP" ? "en-US" : "sv-SE";
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
    .format(major)
    .replace(/ | /g, " ");
  return `${formatted} ${currency}`;
}

/** `formatMoney` without decimals when there are none: "12 000 SEK". */
export function formatMoneyShort(minor: number, currency: string): string {
  return formatMoney(minor, currency).replace(/[.,]00(?= )/, "");
}

/** Parse a decimal amount like "1234.50" or "1234,50" into minor units. */
export function parseMoneyInput(input: string, currency: string): number | null {
  const trimmed = input.trim().replace(/\s/g, "").replace(",", ".");
  if (!trimmed) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return null;
  const digits = FRACTION_DIGITS[currency] ?? 2;
  const [major, frac = ""] = trimmed.split(".");
  const minor =
    Number.parseInt(major, 10) * 10 ** digits +
    Number.parseInt(frac.padEnd(digits, "0"), 10);
  return Number.isSafeInteger(minor) ? minor : null;
}

/** Parse a decimal hours value like "10" or "10,5" into a number. */
export function parseHoursInput(input: string): number | null {
  const trimmed = input.trim().replace(",", ".");
  if (!trimmed) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return null;
  const value = Number.parseFloat(trimmed);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function formatHours(hours: number): string {
  return (Math.round(hours * 100) / 100)
    .toFixed(2)
    .replace(/\.?0+$/, "")
    .replace(/^$/, "0");
}

export type InvoiceLine = {
  description: string;
  quantity: string | null;
  unitPrice: string | null;
  amount: string;
};

export type InvoiceBreakdown = {
  lines: InvoiceLine[];
  subtotalMinor: number;
  vatBps: number;
  vatMinor: number;
  totalMinor: number;
};

/** Itemized invoice lines + totals for one client for one month. */
export function buildInvoiceBreakdown(
  client: Client,
  hoursThisMonth: number,
  calendarHours: number,
  monthLabel: string,
  year: number,
  month: number,
): InvoiceBreakdown {
  const lines: InvoiceLine[] = [];
  let subtotalMinor = 0;
  const fraction = monthActivityFraction(client, year, month);
  const totalHours = hoursThisMonth + calendarHours;

  if (
    fraction > 0 &&
    (client.billing_model === "retainer" || client.billing_model === "retainer_plus_hours")
  ) {
    const fee = Math.round((client.monthly_retainer_minor ?? 0) * fraction);
    lines.push({
      description:
        fraction < 1
          ? `Retainer (half month), ${monthLabel}`
          : `Retainer, ${monthLabel}`,
      quantity: null,
      unitPrice: null,
      amount: formatMoney(fee, client.currency),
    });
    subtotalMinor += fee;
  }

  const includedHours =
    client.billing_model === "retainer_plus_hours" ? (client.included_hours ?? 0) : 0;
  const billableHours =
    fraction === 0
      ? 0
      : client.billing_model === "hourly"
        ? totalHours
        : Math.max(0, totalHours - includedHours);

  if (
    (client.billing_model === "hourly" || client.billing_model === "retainer_plus_hours") &&
    billableHours > 0
  ) {
    const rate = client.hourly_rate_minor ?? 0;
    const amount = hourlyAmountMinor(billableHours, rate);
    lines.push({
      description:
        client.billing_model === "hourly"
          ? `Hours, ${monthLabel}`
          : `Hours over included, ${monthLabel}`,
      quantity: `${formatHours(billableHours)} h`,
      unitPrice: formatMoney(rate, client.currency),
      amount: formatMoney(amount, client.currency),
    });
    subtotalMinor += amount;
  }

  const vatBps = client.vat_treatment === "se_25" ? 2500 : 0;
  const vatMinor = Math.round((subtotalMinor * vatBps) / 10000);
  const totalMinor = subtotalMinor + vatMinor;

  return { lines, subtotalMinor, vatBps, vatMinor, totalMinor };
}

export function vatNoteFor(treatment: Client["vat_treatment"]): string | null {
  switch (treatment) {
    case "eu_reverse":
      return "Reverse charge — VAT to be accounted for by the recipient. Article 44 VAT directive.";
    case "export":
      return "Export of services outside the EU — outside the scope of VAT. Article 146 VAT directive.";
    default:
      return null;
  }
}
