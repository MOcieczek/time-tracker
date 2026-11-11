import type { Tables } from "@/lib/database.types";
import type { NormalizedOccurrence } from "./fetch-and-expand";

type Client = Tables<"clients">;

const GENERIC_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "me.com",
  "yahoo.com",
  "proton.me",
  "protonmail.com",
]);

export type MatchResult =
  | { status: "matched"; clientId: string; matchedBy: "email" | "title" }
  | { status: "ambiguous" }
  | { status: "none" };

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function clientMatchesByEmail(client: Client, attendeeEmails: string[]): boolean {
  const exactEmails = new Set<string>();
  const domains = new Set<string>();
  for (const entry of client.emails) {
    const normalized = entry.trim().toLowerCase();
    if (!normalized) continue;
    if (normalized.includes("@")) {
      exactEmails.add(normalized);
    } else {
      domains.add(normalized);
    }
  }

  for (const email of attendeeEmails) {
    if (exactEmails.has(email)) return true;
    const domain = email.split("@")[1];
    if (domain && domains.has(domain) && !GENERIC_EMAIL_DOMAINS.has(domain)) {
      return true;
    }
  }
  return false;
}

function clientMatchesByTitle(client: Client, title: string): boolean {
  const phrases = [client.name, ...client.aliases].filter(Boolean);
  return phrases.some((phrase) => {
    const pattern = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, "i");
    return pattern.test(title);
  });
}

export function matchOccurrence(
  occurrence: NormalizedOccurrence,
  clients: Client[],
): MatchResult {
  const emailMatches = clients.filter((client) =>
    clientMatchesByEmail(client, occurrence.attendeeEmails),
  );
  if (emailMatches.length === 1) {
    return { status: "matched", clientId: emailMatches[0].id, matchedBy: "email" };
  }
  if (emailMatches.length > 1) {
    return { status: "ambiguous" };
  }

  const titleMatches = clients.filter((client) =>
    clientMatchesByTitle(client, occurrence.title),
  );
  if (titleMatches.length === 1) {
    return { status: "matched", clientId: titleMatches[0].id, matchedBy: "title" };
  }
  if (titleMatches.length > 1) {
    return { status: "ambiguous" };
  }

  return { status: "none" };
}
