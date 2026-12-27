import { createServiceClient, getSingleUser } from "@/lib/supabase/service";
import { hasEndedBy } from "@/lib/billing";
import { addMonths, currentYearMonth, localDateIso, localYearMonth, monthBounds } from "@/lib/dates";
import { fetchAndExpandOccurrences } from "./fetch-and-expand";
import { matchOccurrence } from "./match";
import type { TablesInsert } from "@/lib/database.types";

const FETCH_PADDING_DAYS = 2;

function syncWindow() {
  const current = currentYearMonth();
  const previous = addMonths(current.year, current.month, -1);
  const months = [previous, current];

  const { start } = monthBounds(previous.year, previous.month);
  const { end } = monthBounds(current.year, current.month);

  const afterDate = new Date(`${start}T00:00:00Z`);
  afterDate.setUTCDate(afterDate.getUTCDate() - FETCH_PADDING_DAYS);
  const beforeDate = new Date(`${end}T00:00:00Z`);
  beforeDate.setUTCDate(beforeDate.getUTCDate() + FETCH_PADDING_DAYS + 1);

  return { afterDate, beforeDate, months };
}

function inWindow(date: Date, months: { year: number; month: number }[]): boolean {
  const { year, month } = localYearMonth(date);
  return months.some((m) => m.year === year && m.month === month);
}

export type SyncSummary = {
  fetched: number;
  upserted: number;
  deleted: number;
  matchedByEmail: number;
  matchedByTitle: number;
  ambiguous: number;
  skippedNoMatch: number;
};

type Service = ReturnType<typeof createServiceClient>;

/**
 * Adds the calls in the user's calendar to their clients' hours, and notes how it went.
 * Returns null when no calendar is connected: there's nothing to do.
 */
export async function runCalendarSync(): Promise<SyncSummary | null> {
  const supabase = createServiceClient();
  const user = await getSingleUser(supabase);

  const { data: settings, error: settingsError } = await supabase
    .from("calendar_settings")
    .select("ics_url")
    .eq("user_id", user.id)
    .maybeSingle();
  if (settingsError) throw settingsError;
  if (!settings) return null;

  try {
    const summary = await syncCalls(supabase, user, settings.ics_url);
    await noteOutcome(supabase, user.id, settings.ics_url, {
      last_synced_at: new Date().toISOString(),
      last_error: null,
      last_error_at: null,
    });
    return summary;
  } catch (error) {
    // Never the link itself: it's a secret, and errors are shown and logged.
    const message = (error instanceof Error ? error.message : String(error)).replaceAll(
      settings.ics_url,
      "[calendar link]",
    );
    await noteOutcome(supabase, user.id, settings.ics_url, {
      last_error: message,
      last_error_at: new Date().toISOString(),
    });
    throw new Error(message);
  }
}

/** Notes how a sync went, unless the link was changed or removed meanwhile. */
async function noteOutcome(
  supabase: Service,
  userId: string,
  feedUrl: string,
  outcome: { last_synced_at?: string; last_error: string | null; last_error_at: string | null },
) {
  const { error } = await supabase
    .from("calendar_settings")
    .update(outcome)
    .eq("user_id", userId)
    .eq("ics_url", feedUrl);
  if (error) throw error;
}

async function syncCalls(
  supabase: Service,
  user: { id: string; email: string },
  feedUrl: string,
): Promise<SyncSummary> {
  const userId = user.id;
  const { afterDate, beforeDate, months } = syncWindow();

  const [{ data: clients, error: clientsError }, occurrences] = await Promise.all([
    supabase.from("clients").select("*").eq("user_id", userId),
    fetchAndExpandOccurrences(feedUrl, user.email, afterDate, beforeDate),
  ]);
  if (clientsError) throw clientsError;

  const { data: existingRows, error: existingError } = await supabase
    .from("calendar_events")
    .select("*")
    .eq("user_id", userId)
    .gte("occurrence_start", afterDate.toISOString())
    .lte("occurrence_start", beforeDate.toISOString());
  if (existingError) throw existingError;

  const existingByKey = new Map(
    (existingRows ?? []).map((row) => [
      `${row.event_uid}|${new Date(row.occurrence_start).getTime()}`,
      row,
    ]),
  );

  const stillPresentKeys = new Set<string>();
  const upsertRows: TablesInsert<"calendar_events">[] = [];
  const summary: SyncSummary = {
    fetched: 0,
    upserted: 0,
    deleted: 0,
    matchedByEmail: 0,
    matchedByTitle: 0,
    ambiguous: 0,
    skippedNoMatch: 0,
  };

  for (const occurrence of occurrences) {
    if (!inWindow(occurrence.occurrenceStart, months)) continue;
    summary.fetched += 1;

    const key = `${occurrence.uid}|${occurrence.occurrenceStart.getTime()}`;
    stillPresentKeys.add(key);
    const existing = existingByKey.get(key);

    let clientId: string | null;
    let matchedBy: "email" | "title" | "manual" | null;

    if (existing?.matched_by === "manual") {
      clientId = existing.client_id;
      matchedBy = "manual";
    } else {
      const day = localDateIso(occurrence.occurrenceStart);
      const result = matchOccurrence(
        occurrence,
        (clients ?? []).filter((client) => !hasEndedBy(client, day)),
      );
      if (result.status === "none") {
        if (!existing) {
          summary.skippedNoMatch += 1;
          continue;
        }
        clientId = null;
        matchedBy = null;
      } else if (result.status === "ambiguous") {
        clientId = null;
        matchedBy = null;
        summary.ambiguous += 1;
      } else {
        clientId = result.clientId;
        matchedBy = result.matchedBy;
        if (result.matchedBy === "email") summary.matchedByEmail += 1;
        else summary.matchedByTitle += 1;
      }
    }

    const computedHours =
      Math.round(
        ((occurrence.occurrenceEnd.getTime() - occurrence.occurrenceStart.getTime()) /
          3_600_000) *
          100,
      ) / 100;

    upsertRows.push({
      user_id: userId,
      event_uid: occurrence.uid,
      occurrence_start: occurrence.occurrenceStart.toISOString(),
      occurrence_end: occurrence.occurrenceEnd.toISOString(),
      title: occurrence.title,
      hours: existing?.hours_edited ? existing.hours : computedHours,
      hours_edited: existing?.hours_edited ?? false,
      client_id: clientId,
      matched_by: matchedBy,
      excluded: existing?.excluded ?? false,
    });
  }

  if (upsertRows.length > 0) {
    const { error: upsertError } = await supabase
      .from("calendar_events")
      .upsert(upsertRows, { onConflict: "user_id,event_uid,occurrence_start" });
    if (upsertError) throw upsertError;
    summary.upserted = upsertRows.length;
  }

  const idsToDelete = (existingRows ?? [])
    .filter((row) => {
      if (row.excluded) return false;
      if (!inWindow(new Date(row.occurrence_start), months)) return false;
      const key = `${row.event_uid}|${new Date(row.occurrence_start).getTime()}`;
      return !stillPresentKeys.has(key);
    })
    .map((row) => row.id);

  if (idsToDelete.length > 0) {
    const { error: deleteError } = await supabase
      .from("calendar_events")
      .delete()
      .in("id", idsToDelete);
    if (deleteError) throw deleteError;
    summary.deleted = idsToDelete.length;
  }

  return summary;
}
