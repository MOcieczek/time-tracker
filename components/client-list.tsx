"use client";

import { useMemo, useState } from "react";
import { Building, Plus } from "iconoir-react";
import { Button, Stack, Text, Thumbnail } from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import {
  computeClientAmountMinor,
  formatHours,
  formatMoney,
  sumCalendarHours,
} from "@/lib/billing";
import { generateMonthInvoices } from "@/app/actions";
import { ClientForm } from "@/components/client-form";
import styles from "@/components/client-list.module.css";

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
    try {
      const result = await generateMonthInvoices(year, month);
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
    } catch (error) {
      setInvoiceError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsInvoicing(false);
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

  const inactiveCount = clients.filter((c) => !c.is_active).length;

  return (
    <div className={styles.panel}>
      <Stack direction="row" justify="between" align="center" gap="2" style={{ marginBottom: "var(--sk-space-3)" }}>
        <Text style={{ font: "var(--sk-typography-heading-3-medium)" }}>
          Clients
        </Text>
        <Button icon label="Add client" variant="outline" onClick={() => setEditingClient("new")}>
          <Plus />
        </Button>
      </Stack>

      <ul className={styles.list}>
        {rows.length === 0 ? (
          <li style={{ padding: "var(--sk-space-9) var(--sk-space-5)", textAlign: "center" }}>
            <Text variant="muted" size="sm">
              No active clients yet.
            </Text>
          </li>
        ) : (
          rows.map(({ client, hours, amountMinor }) => (
            <li key={client.id}>
              <button
                onClick={() => setEditingClient(client)}
                className={styles.row}
              >
                <Thumbnail.Root size="md" aria-label={client.name}>
                  {client.logo_url ? (
                    <Thumbnail.Image src={client.logo_url} alt="" />
                  ) : null}
                  <Thumbnail.Fallback>
                    <Building />
                  </Thumbnail.Fallback>
                </Thumbnail.Root>
                <div className={styles.rowText}>
                  <Text size="lg" weight="medium" className={styles.rowTitle}>
                    {client.name}
                  </Text>
                  <span className={styles.rowMeta}>
                    <Text variant="muted" size="md">
                      {formatHours(hours)} h
                    </Text>
                    <Text size="md" className={styles.tabularNums}>
                      {formatMoney(amountMinor, client.currency)}
                    </Text>
                  </span>
                </div>
              </button>
            </li>
          ))
        )}
      </ul>

      {totalsByCurrency.size > 0 ? (
        <div className={styles.totals}>
          {[...totalsByCurrency.entries()].map(([currency, minor]) => (
            <div key={currency} className={styles.totalRow}>
              <Text variant="muted" size="sm" weight="medium">
                Total {currency}
              </Text>
              <Text size="sm" weight="medium" className={styles.tabularNums}>
                {formatMoney(minor, currency)}
              </Text>
            </div>
          ))}
        </div>
      ) : null}

      {inactiveCount > 0 ? (
        <Text variant="muted" size="xs" style={{ marginTop: "var(--sk-space-2)", padding: "0 var(--sk-space-5)" }}>
          {inactiveCount} inactive client{inactiveCount === 1 ? "" : "s"} hidden.
        </Text>
      ) : null}

      <div className={styles.footer}>
        <Button
          onClick={handleInvoice}
          disabled={isInvoicing || activeClients.length === 0}
          style={{ width: "100%" }}
        >
          {isInvoicing ? "Generating…" : "Invoice"}
        </Button>
        {invoiceError ? (
          <Text variant="danger" size="xs" style={{ marginTop: "var(--sk-space-2)", padding: "0 var(--sk-space-1)" }}>
            {invoiceError}
          </Text>
        ) : null}
        {invoiceMessage ? (
          <Text variant="muted" size="xs" style={{ marginTop: "var(--sk-space-2)", padding: "0 var(--sk-space-1)" }}>
            {invoiceMessage}
          </Text>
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
