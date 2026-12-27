import ICAL from "ical.js";
import IcalExpander from "ical-expander";

export type NormalizedOccurrence = {
  uid: string;
  occurrenceStart: Date;
  occurrenceEnd: Date;
  title: string;
  attendeeEmails: string[];
};

function emailFromUri(uri: string | null | undefined): string | null {
  if (!uri) return null;
  const match = /^mailto:(.+)$/i.exec(uri.trim());
  return (match ? match[1] : uri).trim().toLowerCase();
}

function isCancelled(item: ICAL.Event): boolean {
  const status = item.component.getFirstPropertyValue("status");
  return typeof status === "string" && status.toUpperCase() === "CANCELLED";
}

function isDeclinedByMe(item: ICAL.Event, mine: Set<string>): boolean {
  for (const attendee of item.attendees) {
    const email = emailFromUri(attendee.getFirstValue() as string | null);
    if (!email || !mine.has(email)) continue;
    const partstat = String(attendee.getParameter("partstat") ?? "").toUpperCase();
    if (partstat === "DECLINED") return true;
  }
  return false;
}

function participantEmails(item: ICAL.Event, mine: Set<string>): string[] {
  const emails = new Set<string>();
  const organizerEmail = emailFromUri(item.organizer);
  if (organizerEmail) emails.add(organizerEmail);
  for (const attendee of item.attendees) {
    const email = emailFromUri(attendee.getFirstValue() as string | null);
    if (email) emails.add(email);
  }
  for (const email of mine) emails.delete(email);
  return [...emails];
}

const FEED_TIMEOUT_MS = 15_000;

/** Reads a calendar's iCal file. Throws when Google doesn't hand one over. */
export async function fetchFeed(feedUrl: string): Promise<string> {
  // Local tests only: reads a made-up calendar instead of Google. Ignored on Vercel.
  const testFeed =
    process.env.NODE_ENV === "development" ? process.env.CALENDAR_FEED_URL_FOR_TESTS : undefined;
  const response = await fetch(testFeed || feedUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Google answered ${response.status}`);
  }
  const ics = await response.text();
  if (!ics.trimStart().startsWith("BEGIN:VCALENDAR")) {
    throw new Error("Google didn't send a calendar");
  }
  return ics;
}

/**
 * Fetches the private ICS feed and expands it into individual, already-filtered
 * occurrences between `afterDate` and `beforeDate` (inclusive-ish, per ical-expander).
 * Recurrence exceptions (moved/edited/cancelled single instances) and EXDATE-excluded
 * occurrences are already resolved by ical-expander; this only filters out all-day,
 * cancelled, and declined-by-me events. `myEmail` is the user's own address: the guest
 * who is them, never matched to a client.
 */
export async function fetchAndExpandOccurrences(
  feedUrl: string,
  myEmail: string,
  afterDate: Date,
  beforeDate: Date,
): Promise<NormalizedOccurrence[]> {
  const ics = await fetchFeed(feedUrl);

  const expander = new IcalExpander({ ics, maxIterations: 5000 });
  const { events, occurrences } = expander.between(afterDate, beforeDate);

  const combined: { item: ICAL.Event; startDate: ICAL.Time; endDate: ICAL.Time }[] = [
    ...events.map((item) => ({ item, startDate: item.startDate, endDate: item.endDate })),
    ...occurrences,
  ];

  const mine = new Set([myEmail.trim().toLowerCase()].filter(Boolean));
  const normalized: NormalizedOccurrence[] = [];

  for (const { item, startDate, endDate } of combined) {
    if (startDate.isDate) continue; // all-day event
    if (isCancelled(item)) continue;
    if (isDeclinedByMe(item, mine)) continue;
    normalized.push({
      uid: item.uid,
      occurrenceStart: startDate.toJSDate(),
      occurrenceEnd: endDate.toJSDate(),
      title: item.summary ?? "",
      attendeeEmails: participantEmails(item, mine),
    });
  }

  return normalized;
}
