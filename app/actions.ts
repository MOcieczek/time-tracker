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
import { SELLER } from "@/lib/company";
import { renderInvoicePdf } from "@/lib/invoices/generate";
import { runCalendarSync } from "@/lib/calendar-sync/run-sync";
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
  billingModel: "hourly" | "retainer" | "retainer_plus_hours";
  currency: "SEK" | "EUR" | "USD";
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

  const trimmedOrNull = (value: string) => {
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  };

  return {
    payload: {
      name,
      start_date: startDate,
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

const LOGO_BUCKET = "client-logos";
const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const LOGO_EXT_BY_TYPE: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

export async function uploadClientLogo(
  formData: FormData,
): Promise<ActionResult<{ url: string }>> {
  const file = formData.get("file");
  if (!(file instanceof File)) return { ok: false, error: "No file provided." };

  const ext = LOGO_EXT_BY_TYPE[file.type];
  if (!ext) return { ok: false, error: "Use a PNG, JPEG, WebP, or SVG image." };
  if (file.size > MAX_LOGO_BYTES) return { ok: false, error: "Logo must be under 2 MB." };

  const supabase = await createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
  const { error: uploadError } = await supabase.storage
    .from(LOGO_BUCKET)
    .upload(path, file, { contentType: file.type });
  if (uploadError) return { ok: false, error: uploadError.message };

  const { data } = supabase.storage.from(LOGO_BUCKET).getPublicUrl(path);
  return { ok: true, data: { url: data.publicUrl } };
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
 */
export async function generateMonthInvoices(
  year: number,
  month: number,
): Promise<ActionResult<GeneratedInvoice[]>> {
  try {
    await runCalendarSync();
  } catch (error) {
    return {
      ok: false,
      error: `Calendar sync failed: ${error instanceof Error ? error.message : String(error)}`,
    };
  }

  const supabase = await createSupabaseClient();

  const { data: clients, error: clientsError } = await supabase
    .from("clients")
    .select("*")
    .eq("is_active", true)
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
      seller: SELLER,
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

export async function setCalendarEventHours(
  id: string,
  hours: number,
): Promise<ActionResult<Tables<"calendar_events">>> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("calendar_events")
    .update({ hours, hours_edited: true })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}

export async function setCalendarEventClient(
  id: string,
  clientId: string,
): Promise<ActionResult<Tables<"calendar_events">>> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("calendar_events")
    .update({ client_id: clientId, matched_by: "manual" })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}

export async function setCalendarEventExcluded(
  id: string,
  excluded: boolean,
): Promise<ActionResult<Tables<"calendar_events">>> {
  const supabase = await createSupabaseClient();
  const { data, error } = await supabase
    .from("calendar_events")
    .update({ excluded })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data };
}
