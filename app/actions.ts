"use server";

import { createClient as createSupabaseClient } from "@/lib/supabase/server";
import {
  addDaysIso,
  formatMonthHeading,
  localYearMonth,
  monthBounds,
  todayIso,
} from "@/lib/dates";
import {
  buildInvoiceBreakdown,
  formatMoney,
  parseHoursInput,
  parseMoneyInput,
  sumCalendarHours,
  vatNoteFor,
} from "@/lib/billing";
import { renderInvoicePdf } from "@/lib/invoices/generate";
import { runCalendarSync } from "@/lib/calendar-sync/run-sync";
import { fetchFeed } from "@/lib/calendar-sync/fetch-and-expand";
import { isSecretGoogleLink } from "@/lib/calendar-sync/link";
import type { Tables, TablesInsert } from "@/lib/database.types";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function getClients(): Promise<Tables<"clients">[]> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw error;
  return data;
}

export async function getMonthEntries(
  year: number,
  month: number,
): Promise<Tables<"time_entries">[]> {
  const supabase = await createSupabaseClient();
  const { start, end } = monthBounds(year, month);
  const { data, error } = await supabase
    .from("time_entries")
    .select("*")
    .gte("entry_date", start)
    .lte("entry_date", end);
  if (error) throw error;
  return data;
}

export async function saveDayEntries(
  dateIso: string,
  rows: { clientId: string; hours: number | null }[],
): Promise<ActionResult<Tables<"time_entries">[]>> {
  const supabase = await createSupabaseClient();

  const toDelete = rows.filter((r) => !r.hours || r.hours <= 0);
  const toUpsert = rows.filter((r) => r.hours && r.hours > 0);

  if (toDelete.length > 0) {
    const { error } = await supabase
      .from("time_entries")
      .delete()
      .eq("entry_date", dateIso)
      .in(
        "client_id",
        toDelete.map((r) => r.clientId),
      );
    if (error) return { ok: false, error: error.message };
  }

  let saved: Tables<"time_entries">[] = [];
  if (toUpsert.length > 0) {
    const payload: TablesInsert<"time_entries">[] = toUpsert.map((r) => ({
      client_id: r.clientId,
      entry_date: dateIso,
      hours: r.hours!,
    }));
    const { data, error } = await supabase
      .from("time_entries")
      .upsert(payload, { onConflict: "client_id,entry_date" })
      .select("*");
    if (error) return { ok: false, error: error.message };
    saved = data;
  }

  return { ok: true, data: saved };
}

export type ClientFormInput = {
  id?: string;
  name: string;
  startDateInput: string;
  /** Empty while the client is ongoing. */
  endDateInput: string;
  billingModel: "hourly" | "retainer" | "retainer_plus_hours";
  currency: "SEK" | "EUR" | "USD" | "GBP";
  hourlyRateInput: string;
  monthlyRetainerInput: string;
  includedHoursInput: string;
  isActive: boolean;
  contactPerson: string;
  contactEmail: string;
  legalName: string;
  orgNumber: string;
  vatNumber: string;
  addressLine1: string;
  postalCode: string;
  city: string;
  country: string;
  vatTreatment: "se_25" | "eu_reverse" | "export";
  paymentTermsDaysInput: string;
  emailsInput: string;
  aliasesInput: string;
  logoUrl: string | null;
};

function trimmedOrNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function parseCommaList(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseNonNegativeIntInput(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (!/^\d+$/.test(trimmed)) return null;
  return Number.parseInt(trimmed, 10);
}

function buildClientPayload(input: ClientFormInput): {
  payload: TablesInsert<"clients">;
  error?: string;
} {
  const name = input.name.trim();
  if (!name) return { payload: {} as never, error: "Name is required." };

  const startDate = input.startDateInput.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    return { payload: {} as never, error: "Enter a valid start date." };
  }

  const endDate = input.endDateInput.trim();
  if (endDate && !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    return { payload: {} as never, error: "Enter a valid end date." };
  }
  if (endDate && endDate < startDate) {
    return { payload: {} as never, error: "The end date can't be before the start date." };
  }

  const hourlyRateMinor =
    input.billingModel === "hourly" || input.billingModel === "retainer_plus_hours"
      ? parseMoneyInput(input.hourlyRateInput, input.currency)
      : null;
  const monthlyRetainerMinor =
    input.billingModel === "retainer" || input.billingModel === "retainer_plus_hours"
      ? parseMoneyInput(input.monthlyRetainerInput, input.currency)
      : null;

  if (
    (input.billingModel === "hourly" || input.billingModel === "retainer_plus_hours") &&
    hourlyRateMinor === null
  ) {
    return { payload: {} as never, error: "Enter a valid hourly rate." };
  }
  if (
    (input.billingModel === "retainer" || input.billingModel === "retainer_plus_hours") &&
    monthlyRetainerMinor === null
  ) {
    return { payload: {} as never, error: "Enter a valid monthly retainer." };
  }

  const includedHours =
    input.billingModel === "retainer_plus_hours"
      ? parseHoursInput(input.includedHoursInput)
      : null;

  if (input.billingModel === "retainer_plus_hours" && includedHours === null) {
    return { payload: {} as never, error: "Enter valid included hours." };
  }

  const paymentTermsDays =
    input.paymentTermsDaysInput.trim() === ""
      ? 30
      : parseNonNegativeIntInput(input.paymentTermsDaysInput);
  if (paymentTermsDays === null) {
    return { payload: {} as never, error: "Enter valid payment terms (days)." };
  }

  return {
    payload: {
      name,
      start_date: startDate,
      end_date: endDate || null,
      billing_model: input.billingModel,
      currency: input.currency,
      hourly_rate_minor: hourlyRateMinor,
      monthly_retainer_minor: monthlyRetainerMinor,
      included_hours: includedHours,
      is_active: input.isActive,
      contact_person: trimmedOrNull(input.contactPerson),
      contact_email: trimmedOrNull(input.contactEmail),
      legal_name: trimmedOrNull(input.legalName),
      org_number: trimmedOrNull(input.orgNumber),
      vat_number: trimmedOrNull(input.vatNumber),
      address_line1: trimmedOrNull(input.addressLine1),
      postal_code: trimmedOrNull(input.postalCode),
      city: trimmedOrNull(input.city),
      country: trimmedOrNull(input.country),
      vat_treatment: input.vatTreatment,
      payment_terms_days: paymentTermsDays,
      emails: parseCommaList(input.emailsInput),
      aliases: parseCommaList(input.aliasesInput),
      logo_url: input.logoUrl,
    },
  };
}

/** The user's own company, as printed on their invoices. */
export async function getCompany(): Promise<Tables<"company_details"> | null> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase.from("company_details").select("*").maybeSingle();
  if (error) throw error;
  return data;
}

export type CompanyFormInput = {
  legalName: string;
  addressLine1: string;
  postalCode: string;
  city: string;
  country: string;
  orgNumber: string;
  vatNumber: string;
  email: string;
  phone: string;
  iban: string;
  bic: string;
  bankgiro: string;
};

export async function saveCompany(
  input: CompanyFormInput,
): Promise<ActionResult<Tables<"company_details">>> {
  const payload: TablesInsert<"company_details"> = {
    legal_name: input.legalName.trim(),
    address_line1: input.addressLine1.trim(),
    postal_code: input.postalCode.trim(),
    city: input.city.trim(),
    country: input.country.trim(),
    org_number: input.orgNumber.trim(),
    vat_number: input.vatNumber.trim(),
    email: trimmedOrNull(input.email),
    phone: trimmedOrNull(input.phone),
    iban: trimmedOrNull(input.iban),
    bic: trimmedOrNull(input.bic),
    bankgiro: trimmedOrNull(input.bankgiro),
  };
  if (
    !payload.legal_name ||
    !payload.address_line1 ||
    !payload.postal_code ||
    !payload.city ||
    !payload.country ||
    !payload.org_number ||
    !payload.vat_number
  ) {
    return { ok: false, error: "Fill in your company's name, address, org. number and VAT number." };
  }
  if (!payload.iban && !payload.bankgiro) {
    return { ok: false, error: "Add an IBAN or a Bankgiro, so clients can pay you." };
  }

  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "You're logged out. Log in and try again." };

  const { data, error } = await supabase
    .from("company_details")
    .upsert({ ...payload, user_id: user.id }, { onConflict: "user_id" })
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}

/**
 * How the calendar connection is doing. Never the link itself: it's a secret, and
 * stays on the server.
 */
export type CalendarStatus = {
  /** When calls were last added. Null until the first update. */
  lastSyncedAt: string | null;
  /** When it was connected, for a link that has never worked. */
  connectedAt: string;
  /** The last try failed: new calls aren't being added. */
  failing: boolean;
};

export async function getCalendarStatus(): Promise<CalendarStatus | null> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("calendar_settings")
    .select("last_synced_at, last_error_at, created_at")
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    lastSyncedAt: data.last_synced_at,
    connectedAt: data.created_at,
    failing: data.last_error_at !== null,
  };
}

/**
 * Connects a new calendar link, or removes the saved one. A new link is tried before
 * it's saved, then the calls in it are added straight away. Calls already added stay
 * when the link is removed.
 */
export async function saveCalendar(input: {
  link: string;
  remove: boolean;
}): Promise<ActionResult<CalendarStatus | null>> {
  const link = input.link.trim();
  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "You're logged out. Log in and try again." };

  if (!link) {
    if (input.remove) {
      const { error } = await supabase.from("calendar_settings").delete().eq("user_id", user.id);
      if (error) return { ok: false, error: "Couldn't remove the calendar link. Try again." };
      return { ok: true, data: null };
    }
    return { ok: true, data: await getCalendarStatus() };
  }

  if (!isSecretGoogleLink(link)) {
    return { ok: false, error: "This isn't the secret address. It ends in “basic.ics”." };
  }
  try {
    await fetchFeed(link);
  } catch {
    return {
      ok: false,
      error: "Google didn't accept this link. Copy the secret address again, and paste it.",
    };
  }

  const now = new Date().toISOString();
  const { error } = await supabase.from("calendar_settings").upsert(
    {
      user_id: user.id,
      ics_url: link,
      last_synced_at: null,
      last_error: null,
      last_error_at: null,
      created_at: now,
      updated_at: now,
    },
    { onConflict: "user_id" },
  );
  if (error) return { ok: false, error: "Couldn't save the calendar link. Try again." };

  // Saved either way: a failed first update shows in the panel, and is tried again daily.
  await runCalendarSync().catch(() => null);
  return { ok: true, data: await getCalendarStatus() };
}

const SITE_ICON_FETCH_TIMEOUT_MS = 8000;

function isPrivateHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === "localhost" || lower.endsWith(".localhost")) return true;
  if (lower === "0.0.0.0" || lower === "::1") return true;
  if (/^127\./.test(lower)) return true;
  if (/^10\./.test(lower)) return true;
  if (/^192\.168\./.test(lower)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(lower)) return true;
  if (lower === "169.254.169.254") return true;
  return false;
}

function getAttr(tag: string, name: string): string | undefined {
  const match = tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  if (match?.[1] === undefined) return undefined;
  return match[1]
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function sizeArea(sizes: string | undefined): number {
  if (!sizes) return 0;
  if (sizes.toLowerCase() === "any") return Number.MAX_SAFE_INTEGER;
  const match = sizes.match(/(\d+)\s*x\s*(\d+)/i);
  if (!match) return 0;
  return Number(match[1]) * Number(match[2]);
}

// Picks the icon a browser would show in its tab/address bar: prefers
// apple-touch-icon (usually a large, square brand mark) over a generic
// favicon link, and the largest declared size within each.
function extractIconHref(html: string): string | null {
  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  let best: { href: string; score: number } | null = null;
  for (const tag of linkTags) {
    const rel = getAttr(tag, "rel")?.toLowerCase();
    const href = getAttr(tag, "href");
    if (!rel || !href) continue;
    const tokens = rel.split(/\s+/);
    const isAppleTouch = tokens.includes("apple-touch-icon") || tokens.includes("apple-touch-icon-precomposed");
    const isIcon = tokens.includes("icon") || tokens.includes("shortcut");
    if (!isAppleTouch && !isIcon) continue;
    const score = sizeArea(getAttr(tag, "sizes")) + (isAppleTouch ? 1_000_000 : 0);
    if (!best || score > best.score) {
      best = { href, score };
    }
  }
  return best?.href ?? null;
}

export async function fetchSiteIcon(
  siteUrlInput: string,
): Promise<ActionResult<{ url: string }>> {
  const trimmed = siteUrlInput.trim();
  if (!trimmed) return { ok: false, error: "Enter a website URL." };

  let target: URL;
  try {
    target = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return { ok: false, error: "That doesn't look like a valid URL." };
  }
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    return { ok: false, error: "Only http/https URLs are supported." };
  }
  if (isPrivateHost(target.hostname)) {
    return { ok: false, error: "That host isn't allowed." };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SITE_ICON_FETCH_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(target.toString(), {
      signal: controller.signal,
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; SkepticLogoFetcher/1.0)" },
    });
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error && error.name === "AbortError"
          ? "Timed out fetching that page."
          : "Couldn't reach that URL.",
    };
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    return { ok: false, error: `That page returned ${response.status}.` };
  }

  const html = await response.text();
  const pageUrl = response.url || target.toString();
  const iconHref = extractIconHref(html) ?? "/favicon.ico";

  let resolvedUrl: string;
  try {
    resolvedUrl = new URL(iconHref, pageUrl).toString();
  } catch {
    return { ok: false, error: "The page's icon URL is invalid." };
  }

  // The /favicon.ico fallback is a guess (no <link rel="icon"> was declared),
  // so verify it actually exists before handing it back as the logo.
  if (!extractIconHref(html)) {
    try {
      const iconCheck = await fetch(resolvedUrl, { method: "HEAD" });
      if (!iconCheck.ok) {
        return { ok: false, error: "No icon found on that page." };
      }
    } catch {
      return { ok: false, error: "No icon found on that page." };
    }
  }

  return { ok: true, data: { url: resolvedUrl } };
}

export async function createClientRecord(
  input: ClientFormInput,
): Promise<ActionResult<Tables<"clients">>> {
  const { payload, error: validationError } = buildClientPayload(input);
  if (validationError) return { ok: false, error: validationError };

  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("clients")
    .insert(payload)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}

export async function updateClientRecord(
  input: ClientFormInput,
): Promise<ActionResult<Tables<"clients">>> {
  if (!input.id) return { ok: false, error: "Missing client id." };
  const { payload, error: validationError } = buildClientPayload(input);
  if (validationError) return { ok: false, error: validationError };

  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("clients")
    .update(payload)
    .eq("id", input.id)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}

export type GeneratedInvoice = {
  clientName: string;
  fileName: string;
  base64: string;
};

type InvoiceBuyer = {
  legalName: string;
  contactPerson: string | null;
  orgNumber: string | null;
  addressLine1: string | null;
  postalCode: string | null;
  city: string | null;
  country: string | null;
};

function sanitizeFileNamePart(value: string): string {
  return value.replace(/[\\/:*?"<>|]/g, "").trim();
}

function vatLabelFor(vatTreatment: Tables<"clients">["vat_treatment"]): string | null {
  return vatTreatment === "se_25" ? "VAT, 25%" : null;
}

/**
 * The invoice number (and issue/due dates) for a given client+month is
 * assigned once and never changes, so re-downloading always produces the
 * same invoice identity. The amounts and line items are NOT frozen — each
 * generation recomputes them from the current hours and client details, so
 * adding more hours after the fact and re-exporting reflects the update.
 *
 * Only the given clients are invoiced; invoices of other clients are untouched.
 */
export async function generateMonthInvoices(
  year: number,
  month: number,
  clientIds: string[],
): Promise<ActionResult<GeneratedInvoice[]>> {
  const company = await getCompany();
  if (!company) {
    return {
      ok: false,
      error: "Add your company details first. Open Company from the menu in the top right corner.",
    };
  }

  try {
    await runCalendarSync();
  } catch {
    return {
      ok: false,
      error:
        "Couldn't read your calendar, so calls could be missing from the invoices. Open Calendar from the menu in the top right corner.",
    };
  }

  const supabase = await createSupabaseClient();

  const { data: clients, error: clientsError } = await supabase
    .from("clients")
    .select("*")
    .eq("is_active", true)
    .in("id", clientIds)
    .order("customer_number", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: true });
  if (clientsError) return { ok: false, error: clientsError.message };

  const { start, end } = monthBounds(year, month);
  const { data: entries, error: entriesError } = await supabase
    .from("time_entries")
    .select("*")
    .gte("entry_date", start)
    .lte("entry_date", end);
  if (entriesError) return { ok: false, error: entriesError.message };

  const { data: calendarEvents, error: calendarError } = await supabase
    .from("calendar_events")
    .select("*")
    .gte("occurrence_start", `${start}T00:00:00Z`)
    .lte("occurrence_start", `${end}T23:59:59Z`)
    .not("client_id", "is", null);
  if (calendarError) return { ok: false, error: calendarError.message };

  const isInTargetMonth = (occurrenceStart: string) => {
    const ym = localYearMonth(new Date(occurrenceStart));
    return ym.year === year && ym.month === month;
  };

  const calendarHoursByClient = new Map<string, number>();
  for (const client of clients) {
    const clientEvents = (calendarEvents ?? []).filter(
      (e) => e.client_id === client.id && isInTargetMonth(e.occurrence_start),
    );
    calendarHoursByClient.set(client.id, sumCalendarHours(clientEvents));
  }

  const { data: existingInvoices, error: existingError } = await supabase
    .from("invoices")
    .select("*")
    .eq("period_year", year)
    .eq("period_month", month);
  if (existingError) return { ok: false, error: existingError.message };

  const existingByClient = new Map(existingInvoices.map((inv) => [inv.client_id, inv]));
  const monthLabel = formatMonthHeading(year, month);
  const today = todayIso();
  const results: GeneratedInvoice[] = [];

  for (const client of clients) {
    const existing = existingByClient.get(client.id);

    const hoursThisMonth = entries
      .filter((e) => e.client_id === client.id)
      .reduce((sum, e) => sum + e.hours, 0);
    const calendarHours = calendarHoursByClient.get(client.id) ?? 0;

    const breakdown = buildInvoiceBreakdown(
      client,
      hoursThisMonth,
      calendarHours,
      monthLabel,
      year,
      month,
    );
    if (!existing && breakdown.totalMinor <= 0) continue;

    const buyer: InvoiceBuyer = {
      legalName: client.legal_name || client.name,
      contactPerson: client.contact_person,
      orgNumber: client.org_number,
      addressLine1: client.address_line1,
      postalCode: client.postal_code,
      city: client.city,
      country: client.country,
    };

    let invoiceNumber: number;
    let issueDate: string;
    let dueDate: string;
    let paymentTermsDays: number;

    if (existing) {
      invoiceNumber = existing.invoice_number;
      issueDate = existing.issue_date;
      dueDate = existing.due_date;
      paymentTermsDays = existing.payment_terms_days;

      const { error: updateError } = await supabase
        .from("invoices")
        .update({
          currency: client.currency,
          vat_treatment: client.vat_treatment,
          subtotal_minor: breakdown.subtotalMinor,
          vat_minor: breakdown.vatMinor,
          total_minor: breakdown.totalMinor,
          lines: breakdown.lines,
          buyer,
        })
        .eq("id", existing.id);
      if (updateError) return { ok: false, error: updateError.message };
    } else {
      const { data: newInvoiceNumber, error: numberError } = await supabase.rpc(
        "next_time_tracker_invoice_number",
      );
      if (numberError || newInvoiceNumber == null) {
        return {
          ok: false,
          error: numberError?.message ?? "Could not assign an invoice number.",
        };
      }

      invoiceNumber = newInvoiceNumber;
      issueDate = today;
      dueDate = addDaysIso(today, client.payment_terms_days);
      paymentTermsDays = client.payment_terms_days;

      const { error: insertError } = await supabase.from("invoices").insert({
        client_id: client.id,
        invoice_number: invoiceNumber,
        period_year: year,
        period_month: month,
        currency: client.currency,
        vat_treatment: client.vat_treatment,
        subtotal_minor: breakdown.subtotalMinor,
        vat_minor: breakdown.vatMinor,
        total_minor: breakdown.totalMinor,
        lines: breakdown.lines,
        buyer,
        issue_date: issueDate,
        due_date: dueDate,
        payment_terms_days: paymentTermsDays,
      });
      if (insertError) return { ok: false, error: insertError.message };
    }

    const pdfBuffer = await renderInvoicePdf({
      invoiceNumber,
      customerNumber: client.customer_number,
      issueDate,
      dueDate,
      paymentTermsDays,
      seller: {
        legalName: company.legal_name,
        addressLine1: company.address_line1,
        postalCode: company.postal_code,
        city: company.city,
        country: company.country,
        phone: company.phone,
        email: company.email,
        orgNumber: company.org_number,
        vatNumber: company.vat_number,
        bankgiro: company.bankgiro,
        iban: company.iban,
        bic: company.bic,
      },
      buyer,
      currency: client.currency,
      lines: breakdown.lines,
      subtotal: formatMoney(breakdown.subtotalMinor, client.currency),
      vatLabel: vatLabelFor(client.vat_treatment),
      vatAmount:
        breakdown.vatMinor > 0 ? formatMoney(breakdown.vatMinor, client.currency) : null,
      total: formatMoney(breakdown.totalMinor, client.currency),
      vatNote: vatNoteFor(client.vat_treatment),
    });

    const monthName = monthLabel.split(" ")[0];
    results.push({
      clientName: client.name,
      fileName: `Invoice ${invoiceNumber} ${monthName} Skeptic ${sanitizeFileNamePart(client.name)}.pdf`,
      base64: pdfBuffer.toString("base64"),
    });
  }

  return { ok: true, data: results };
}

export async function getMonthCalendarEvents(
  year: number,
  month: number,
): Promise<Tables<"calendar_events">[]> {
  const supabase = await createSupabaseClient();
  const { start, end } = monthBounds(year, month);
  const { data, error } = await supabase
    .from("calendar_events")
    .select("*")
    .gte("occurrence_start", `${start}T00:00:00Z`)
    .lte("occurrence_start", `${end}T23:59:59Z`);
  if (error) throw error;
  return data.filter((e) => {
    const ym = localYearMonth(new Date(e.occurrence_start));
    return ym.year === year && ym.month === month;
  });
}
