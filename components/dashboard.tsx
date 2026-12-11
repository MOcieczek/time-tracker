"use client";

import { useEffect, useMemo, useState } from "react";
import { NavArrowLeft, NavArrowRight, Plus, Xmark } from "iconoir-react";
import {
  Button,
  Canvas,
  EmptyState,
  Heading,
  Icon,
  Stack,
  Text,
  Thumbnail,
  Toast,
  TopBar,
  useToastManager,
} from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import {
  addMonths,
  formatMonthHeading,
  formatYearMonth,
  localDateIso,
  monthBounds,
  todayIso,
} from "@/lib/dates";
import { formatHours, sumCalendarHours } from "@/lib/billing";
import { formatAmounts, formatSplit, summarizeMonth } from "@/lib/month-summary";
import { getMonthCalendarEvents, getMonthEntries, saveDayEntries } from "@/app/actions";
import { ClientCard } from "@/components/client-card";
import { ClientForm } from "@/components/client-form";
import { ClientsMenu } from "@/components/clients-menu";
import { DayPicker } from "@/components/day-picker";
import { InvoiceDialog } from "@/components/invoice-dialog";
import { useAutosave } from "@/components/use-autosave";
import styles from "@/components/dashboard.module.css";

type Entry = Tables<"time_entries">;
type Client = Tables<"clients">;
type CalendarEvent = Tables<"calendar_events">;

type DashboardProps = {
  initialClients: Client[];
  initialYear: number;
  initialMonth: number;
  initialEntries: Record<string, Entry[]>;
  initialCalendarEvents: Record<string, CalendarEvent[]>;
};

/** The month's entries with one client's hours on one day changed. */
function withHours(entries: Entry[], clientId: string, date: string, hours: number): Entry[] {
  const isSame = (entry: Entry) => entry.client_id === clientId && entry.entry_date === date;
  const others = entries.filter((entry) => !isSame(entry));
  if (hours <= 0) return others;
  const existing = entries.find(isSame);
  const now = new Date().toISOString();
  return [
    ...others,
    existing
      ? { ...existing, hours }
      : {
          id: `${date}:${clientId}`,
          client_id: clientId,
          entry_date: date,
          hours,
          user_id: "",
          created_at: now,
          updated_at: now,
        },
  ];
}

function ToastList() {
  const { toasts } = useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <Toast.Root key={toast.id} toast={toast}>
          <Toast.Content>
            <Toast.Description />
          </Toast.Content>
          <Toast.Close aria-label="Close">
            <Icon size="sm">
              <Xmark />
            </Icon>
          </Toast.Close>
        </Toast.Root>
      ))}
    </>
  );
}

export function Dashboard(props: DashboardProps) {
  return (
    <Toast.Provider>
      <MonthPage {...props} />
      <Toast.Portal>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function MonthPage({
  initialClients,
  initialYear,
  initialMonth,
  initialEntries,
  initialCalendarEvents,
}: DashboardProps) {
  const toast = useToastManager();
  const autosave = useAutosave<number>();
  const [clients, setClients] = useState(initialClients);
  const [{ year, month }, setShownMonth] = useState({ year: initialYear, month: initialMonth });
  const [entriesByMonth, setEntriesByMonth] = useState(initialEntries);
  const [eventsByMonth, setEventsByMonth] = useState(initialCalendarEvents);
  const [today, setToday] = useState(() => todayIso());
  const [date, setDate] = useState(today);
  const [editing, setEditing] = useState<Client | "new" | null>(null);
  const [isInvoicing, setIsInvoicing] = useState(false);

  const monthKey = formatYearMonth(year, month);
  const entries = entriesByMonth[monthKey];
  const events = eventsByMonth[monthKey];
  // Until the month is here its hours would read as 0, and changing them would overwrite them.
  const isLoading = !entries || !events;

  const rows = useMemo(
    () => summarizeMonth(clients, entries ?? [], events ?? [], year, month),
    [clients, entries, events, year, month],
  );
  const invoiceableRows = rows.filter((row) => row.amountMinor > 0);
  const workHours = rows.reduce((sum, row) => sum + row.workHours, 0);
  const callHours = rows.reduce((sum, row) => sum + row.callHours, 0);
  const totalHours = formatHours(workHours + callHours);
  const monthTitle = formatMonthHeading(year, month);
  const monthName = monthTitle.split(" ")[0];

  /** Shows a day and the month it's in. */
  async function showDay(nextDate: string) {
    const [nextYear, nextMonth] = nextDate.split("-").map(Number);
    const key = formatYearMonth(nextYear, nextMonth);
    const before = { date, year, month };
    setDate(nextDate);
    setShownMonth({ year: nextYear, month: nextMonth });
    if (entriesByMonth[key] && eventsByMonth[key]) return;
    try {
      const [loadedEntries, loadedEvents] = await Promise.all([
        getMonthEntries(nextYear, nextMonth),
        getMonthCalendarEvents(nextYear, nextMonth),
      ]);
      // Keep what's there if it was loaded twice: it may have unsaved hours.
      setEntriesByMonth((all) => (all[key] ? all : { ...all, [key]: loadedEntries }));
      setEventsByMonth((all) => ({ ...all, [key]: loadedEvents }));
    } catch {
      setDate((current) => (current === nextDate ? before.date : current));
      setShownMonth((current) =>
        formatYearMonth(current.year, current.month) === key
          ? { year: before.year, month: before.month }
          : current,
      );
      toast.add({
        description: `Couldn't load ${formatMonthHeading(nextYear, nextMonth)}. Try again.`,
      });
    }
  }

  /** Opens another month on today, or else on its day closest to today. */
  function showMonth(delta: number) {
    const next = addMonths(year, month, delta);
    const { start, end } = monthBounds(next.year, next.month);
    void showDay(today < start ? start : today > end ? end : today);
  }

  function setHours(client: Client, hours: number) {
    const key = monthKey;
    const day = date;
    const apply = (value: number) =>
      setEntriesByMonth((all) => ({
        ...all,
        [key]: withHours(all[key] ?? [], client.id, day, value),
      }));
    const saveKey = `${day}:${client.id}`;
    apply(hours);
    toast.close(saveKey);
    autosave.schedule(saveKey, {
      value: hours,
      savedValue: dayWorkHours(client.id),
      save: async (value) => {
        const result = await saveDayEntries(day, [{ clientId: client.id, hours: value || null }]);
        return result.ok ? null : result.error;
      },
      onFail: (savedValue) => {
        apply(savedValue);
        toast.add({
          id: saveKey,
          description: `Couldn't save the hours for ${client.name}. Try again.`,
          timeout: 0,
        });
      },
    });
  }

  function dayWorkHours(clientId: string): number {
    const entry = entries?.find((e) => e.client_id === clientId && e.entry_date === date);
    return entry?.hours ?? 0;
  }

  function dayCallHours(clientId: string): number {
    return sumCalendarHours(
      (events ?? []).filter(
        (e) => e.client_id === clientId && localDateIso(new Date(e.occurrence_start)) === date,
      ),
    );
  }

  function handleClientSaved(client: Client) {
    setClients((all) =>
      [...all.filter((c) => c.id !== client.id), client].sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    );
    setEditing(null);
  }

  async function handleInvoicesCreated(count: number) {
    setIsInvoicing(false);
    toast.add({
      description:
        count === 0
          ? "There was nothing to invoice."
          : `${count} ${count === 1 ? "invoice" : "invoices"} created.`,
    });
    // Creating invoices also syncs the calendar, so there may be new calls.
    const synced = await getMonthCalendarEvents(year, month).catch(() => null);
    if (synced) setEventsByMonth((all) => ({ ...all, [monthKey]: synced }));
  }

  // A tab left open overnight moves on to the new day, unless another day was chosen.
  useEffect(() => {
    function handleReturn() {
      const now = todayIso();
      if (document.visibilityState !== "visible" || now === today) return;
      setToday(now);
      if (date === today) void showDay(now);
    }
    document.addEventListener("visibilitychange", handleReturn);
    return () => document.removeEventListener("visibilitychange", handleReturn);
  });

  return (
    <div className={styles.page}>
      <TopBar.Root>
        <TopBar.Leading>
          <Thumbnail.Root aria-label="Skeptic" />
        </TopBar.Leading>
        <TopBar.Trailing>
          <ClientsMenu
            clients={clients}
            today={today}
            onEdit={setEditing}
            onAdd={() => setEditing("new")}
          />
        </TopBar.Trailing>
      </TopBar.Root>

      <Canvas render={<main />}>
        <section aria-label={monthTitle} className={styles.month}>
          <Stack direction="row" justify="between" align="center" gap="4">
            <Text weight="medium">{monthTitle}</Text>
            <Stack direction="row" gap="0">
              <Button icon label="Previous month" variant="ghost" onClick={() => showMonth(-1)}>
                <Icon size="sm">
                  <NavArrowLeft />
                </Icon>
              </Button>
              <Button icon label="Next month" variant="ghost" onClick={() => showMonth(1)}>
                <Icon size="sm">
                  <NavArrowRight />
                </Icon>
              </Button>
            </Stack>
          </Stack>

          <Stack gap="4" className={styles.summary} data-loading={isLoading || undefined}>
            <Heading level={1} className={styles.sentence}>
              <span className={styles.hours}>
                {totalHours} {totalHours === "1" ? "hour" : "hours"} in {monthName}
              </span>{" "}
              <span>{rows.length > 0 ? formatAmounts(rows).join(" and ") : "Nothing to invoice"}</span>
            </Heading>
            <Text variant="muted">{formatSplit(workHours, callHours)}</Text>
          </Stack>

          <Button
            className={styles.create}
            disabled={isLoading || invoiceableRows.length === 0}
            onClick={() => setIsInvoicing(true)}
          >
            {invoiceableRows.length === 1 ? "Create invoice" : "Create invoices"}
          </Button>
        </section>

        <section aria-label="Hours by day" className={styles.day}>
          <Stack direction="row" justify="between" align="center" gap="4">
            <DayPicker date={date} today={today} onChange={(next) => void showDay(next)} />
            <Text variant="muted" role="status">
              {autosave.status === "saving" ? "Saving…" : autosave.status === "saved" ? "Saved" : ""}
            </Text>
          </Stack>

          {rows.length > 0 ? (
            <div className={styles.cards} data-loading={isLoading || undefined}>
              {rows.map((row) => (
                <ClientCard
                  key={row.client.id}
                  summary={row}
                  year={year}
                  month={month}
                  date={date}
                  today={today}
                  dayWorkHours={dayWorkHours(row.client.id)}
                  dayCallHours={dayCallHours(row.client.id)}
                  disabled={isLoading}
                  onHoursChange={(hours) => setHours(row.client, hours)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title={clients.length > 0 ? `No clients in ${monthName}` : "No clients yet"}
              description="Add a client to start logging hours."
              actions={
                <Button variant="secondary" onClick={() => setEditing("new")}>
                  <Icon size="sm">
                    <Plus />
                  </Icon>
                  Add client
                </Button>
              }
            />
          )}
        </section>
      </Canvas>

      {isInvoicing ? (
        <InvoiceDialog
          rows={invoiceableRows}
          year={year}
          month={month}
          monthName={monthName}
          today={today}
          saveHours={autosave.flush}
          onClose={() => setIsInvoicing(false)}
          onCreated={handleInvoicesCreated}
        />
      ) : null}

      {editing !== null ? (
        <ClientForm
          key={editing === "new" ? "new" : editing.id}
          client={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={handleClientSaved}
        />
      ) : null}
    </div>
  );
}
