import {
  computeClientAmountMinor,
  formatHours,
  formatMoneyShort,
  monthActivityFraction,
  sumCalendarHours,
  type Client,
} from "@/lib/billing";
import type { Tables } from "@/lib/database.types";

type Entry = Tables<"time_entries">;
type CalendarEvent = Tables<"calendar_events">;

export type ClientMonth = {
  client: Client;
  /** Hours logged by hand. */
  workHours: number;
  /** Hours from calendar events. */
  callHours: number;
  amountMinor: number;
};

/** Hours and amount for every client who is billable in the month. */
export function summarizeMonth(
  clients: Client[],
  entries: Entry[],
  events: CalendarEvent[],
  year: number,
  month: number,
): ClientMonth[] {
  return clients
    .filter((client) => client.is_active && monthActivityFraction(client, year, month) > 0)
    .map((client) => {
      const workHours = entries
        .filter((entry) => entry.client_id === client.id)
        .reduce((sum, entry) => sum + entry.hours, 0);
      const callHours = sumCalendarHours(events.filter((event) => event.client_id === client.id));
      const amountMinor = computeClientAmountMinor(client, workHours, callHours, year, month);
      return { client, workHours, callHours, amountMinor };
    });
}

/** One formatted sum per currency. Currencies with nothing earned are left out, unless all are. */
export function formatAmounts(rows: ClientMonth[]): string[] {
  const byCurrency = new Map<string, number>();
  for (const { client, amountMinor } of rows) {
    byCurrency.set(client.currency, (byCurrency.get(client.currency) ?? 0) + amountMinor);
  }
  const sums = [...byCurrency.entries()];
  const earned = sums.filter(([, minor]) => minor > 0);
  return (earned.length > 0 ? earned : sums.slice(0, 1)).map(([currency, minor]) =>
    formatMoneyShort(minor, currency),
  );
}

export function formatSplit(workHours: number, callHours: number): string {
  return `${formatHours(workHours)} h work · ${formatHours(callHours)} h calls`;
}

/** How a client is billed, in a few words. */
export function describeBilling(
  { client, workHours, callHours }: ClientMonth,
  year: number,
  month: number,
): string {
  switch (client.billing_model) {
    case "hourly":
      return `${formatMoneyShort(client.hourly_rate_minor ?? 0, client.currency)} per hour`;
    case "retainer":
      return monthActivityFraction(client, year, month) < 1 ? "Half-month retainer" : "Retainer";
    case "retainer_plus_hours":
      return `Retainer, ${formatHours(workHours + callHours)} of ${formatHours(client.included_hours ?? 0)} h used`;
  }
}
