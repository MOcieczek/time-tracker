"use client";

import { useMemo, useState } from "react";
import type { Tables } from "@/lib/database.types";
import {
  computeClientAmountMinor,
  formatHours,
  formatMoney,
  sumCalendarHours,
} from "@/lib/billing";
import { generateMonthInvoices } from "@/app/actions";
import { ClientForm } from "@/components/client-form";

type Client = Tables<"clients">;
type Entry = Tables<"time_entries">;
type CalendarEvent = Tables<"calendar_events">;

function downloadBase64Pdf(fileName: string, base64: string) {
  const link = document.createElement("a");
  link.href = `data:application/pdf;base64,${base64}`;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function ClientList({
  clients,
  activeClients,
  monthEntries,
  monthCalendarEvents,
  year,
  month,
  onClientSaved,
}: {
  clients: Client[];
  activeClients: Client[];
  monthEntries: Entry[];
  monthCalendarEvents: CalendarEvent[];
  year: number;
  month: number;
  onClientSaved: (client: Client) => void;
}) {
  const [editingClient, setEditingClient] = useState<Client | "new" | null>(
    null,
  );
  const [isInvoicing, setIsInvoicing] = useState(false);
  const [invoiceMessage, setInvoiceMessage] = useState<string | null>(null);
  const [invoiceError, setInvoiceError] = useState<string | null>(null);

  async function handleInvoice() {
    setIsInvoicing(true);
    setInvoiceError(null);
    setInvoiceMessage(null);
    const result = await generateMonthInvoices(year, month);
    setIsInvoicing(false);
    if (!result.ok) {
      setInvoiceError(result.error);
      return;
    }
    if (result.data.length === 0) {
      setInvoiceMessage("Nothing to invoice this month.");
      return;
    }
    for (const invoice of result.data) {
      downloadBase64Pdf(invoice.fileName, invoice.base64);
    }
  }

  const hoursByClient = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of monthEntries) {
      map.set(entry.client_id, (map.get(entry.client_id) ?? 0) + entry.hours);
    }
    return map;
  }, [monthEntries]);

  const rows = useMemo(
    () =>
      activeClients.map((client) => {
        const hours = hoursByClient.get(client.id) ?? 0;
        const calendarHours = sumCalendarHours(
          monthCalendarEvents.filter((e) => e.client_id === client.id),
        );
        const amountMinor = computeClientAmountMinor(
          client,
          hours,
          calendarHours,
          year,
          month,
        );
        return { client, hours: hours + calendarHours, amountMinor };
      }),
    [activeClients, hoursByClient, monthCalendarEvents, year, month],
  );

  const totalsByCurrency = useMemo(() => {
    const map = new Map<string, number>();
    for (const row of rows) {
      map.set(
        row.client.currency,
        (map.get(row.client.currency) ?? 0) + row.amountMinor,
      );
    }
    return map;
  }, [rows]);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted">Clients</h2>
        <button
          onClick={() => setEditingClient("new")}
          aria-label="Add client"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent"
        >
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M8 2v12M2 8h12" />
          </svg>
        </button>
      </div>

      <ul className="flex flex-col gap-1">
        {rows.length === 0 ? (
          <li className="rounded-xl px-3 py-6 text-center text-sm text-muted">
            No active clients yet.
          </li>
        ) : (
          rows.map(({ client, hours, amountMinor }) => (
            <li key={client.id}>
              <button
                onClick={() => setEditingClient(client)}
                className="flex w-full flex-col gap-0.5 rounded-xl px-3 py-2.5 text-left hover:bg-bg"
              >
                <span className="truncate text-sm font-medium">
                  {client.name}
                </span>
                <span className="flex items-center justify-between">
                  <span className="text-xs text-muted">
                    {formatHours(hours)} h
                  </span>
                  <span className="text-sm tabular-nums">
                    {formatMoney(amountMinor, client.currency)}
                  </span>
                </span>
              </button>
            </li>
          ))
        )}
      </ul>

      {totalsByCurrency.size > 0 ? (
        <div className="mt-3 border-t border-line pt-3">
          {[...totalsByCurrency.entries()].map(([currency, minor]) => (
            <div
              key={currency}
              className="flex items-center justify-between px-3 py-1 text-sm font-medium"
            >
              <span className="text-muted">Total {currency}</span>
              <span className="tabular-nums">{formatMoney(minor, currency)}</span>
            </div>
          ))}
        </div>
      ) : null}

      {clients.some((c) => !c.is_active) ? (
        <p className="mt-2 px-3 text-xs text-muted">
          {clients.filter((c) => !c.is_active).length} inactive client
          {clients.filter((c) => !c.is_active).length === 1 ? "" : "s"} hidden.
        </p>
      ) : null}

      <div className="mt-auto pt-3">
        <button
          onClick={handleInvoice}
          disabled={isInvoicing || activeClients.length === 0}
          className="h-10 w-full rounded-full bg-accent text-sm font-medium text-accent-ink disabled:opacity-50"
        >
          {isInvoicing ? "Generating…" : "Invoice"}
        </button>
        {invoiceError ? (
          <p className="mt-2 px-1 text-xs text-danger">{invoiceError}</p>
        ) : null}
        {invoiceMessage ? (
          <p className="mt-2 px-1 text-xs text-muted">{invoiceMessage}</p>
        ) : null}
      </div>

      {editingClient !== null ? (
        <ClientForm
          client={editingClient === "new" ? null : editingClient}
          onClose={() => setEditingClient(null)}
          onSaved={(client) => {
            onClientSaved(client);
            setEditingClient(null);
          }}
        />
      ) : null}
    </div>
  );
}
