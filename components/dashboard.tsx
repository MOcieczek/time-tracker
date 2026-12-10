"use client";

import { useMemo, useState, useTransition } from "react";
import { Xmark } from "iconoir-react";
import { Icon, Toast, useToastManager } from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import {
  addMonths,
  formatYearMonth,
  localDateIso,
  localYearMonth,
  todayIso,
} from "@/lib/dates";
import { hasEndedBy, monthActivityFraction } from "@/lib/billing";
import { getMonthEntries, getMonthCalendarEvents } from "@/app/actions";
import { LOGO_VIEWBOX, LOGO_PATHS } from "@/lib/invoices/logo";
import { ClientList } from "@/components/client-list";
import { MonthCalendar } from "@/components/month-calendar";
import { DayPanel } from "@/components/day-panel";
import styles from "@/components/dashboard.module.css";

type Entry = Tables<"time_entries">;
type Client = Tables<"clients">;
type CalendarEvent = Tables<"calendar_events">;

function ToastList() {
  const { toasts } = useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <Toast.Root key={toast.id} toast={toast}>
          <Toast.Content>
            <Toast.Description />
          </Toast.Content>
          <Toast.Close>
            <Icon size="sm">
              <Xmark />
            </Icon>
          </Toast.Close>
        </Toast.Root>
      ))}
    </>
  );
}

export function Dashboard({
  initialClients,
  initialYear,
  initialMonth,
  initialEntries,
  initialCalendarEvents,
}: {
  initialClients: Client[];
  initialYear: number;
  initialMonth: number;
  initialEntries: Record<string, Entry[]>;
  initialCalendarEvents: Record<string, CalendarEvent[]>;
}) {
  const [clients, setClients] = useState(initialClients);
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonth);
  const [entriesByMonth, setEntriesByMonth] =
    useState<Record<string, Entry[]>>(initialEntries);
  const [calendarEventsByMonth, setCalendarEventsByMonth] =
    useState<Record<string, CalendarEvent[]>>(initialCalendarEvents);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso());
  const [isLoadingMonth, startMonthTransition] = useTransition();

  const monthKey = formatYearMonth(year, month);
  const monthEntries = useMemo(
    () => entriesByMonth[monthKey] ?? [],
    [entriesByMonth, monthKey],
  );
  const monthCalendarEvents = useMemo(
    () => calendarEventsByMonth[monthKey] ?? [],
    [calendarEventsByMonth, monthKey],
  );

  async function ensureMonthLoaded(y: number, m: number) {
    const key = formatYearMonth(y, m);
    if (!entriesByMonth[key]) {
      const data = await getMonthEntries(y, m);
      setEntriesByMonth((prev) => ({ ...prev, [key]: data }));
    }
    if (!calendarEventsByMonth[key]) {
      const events = await getMonthCalendarEvents(y, m);
      setCalendarEventsByMonth((prev) => ({ ...prev, [key]: events }));
    }
  }

  function goToMonth(y: number, m: number) {
    setYear(y);
    setMonth(m);
    startMonthTransition(async () => {
      await ensureMonthLoaded(y, m);
    });
  }

  function handlePrevMonth() {
    const { year: y, month: m } = addMonths(year, month, -1);
    goToMonth(y, m);
  }

  function handleNextMonth() {
    const { year: y, month: m } = addMonths(year, month, 1);
    goToMonth(y, m);
  }

  function handleSelectDay(iso: string, dayYear: number, dayMonth: number) {
    if (dayYear !== year || dayMonth !== month) {
      goToMonth(dayYear, dayMonth);
    }
    setSelectedDate(iso);
  }

  function handleEntriesSaved(dateIso: string, saved: Entry[]) {
    const key = formatYearMonth(year, month);
    setEntriesByMonth((prev) => {
      const current = prev[key] ?? [];
      const withoutDay = current.filter((e) => e.entry_date !== dateIso);
      return { ...prev, [key]: [...withoutDay, ...saved] };
    });
  }

  function handleCalendarEventUpdated(updated: CalendarEvent) {
    const { year: y, month: m } = localYearMonth(new Date(updated.occurrence_start));
    const key = formatYearMonth(y, m);
    setCalendarEventsByMonth((prev) => {
      const current = prev[key] ?? [];
      const withoutEvent = current.filter((e) => e.id !== updated.id);
      return { ...prev, [key]: [...withoutEvent, updated] };
    });
  }

  function handleClientSaved(client: Client) {
    setClients((prev) => {
      const exists = prev.some((c) => c.id === client.id);
      const next = exists
        ? prev.map((c) => (c.id === client.id ? client : c))
        : [...prev, client];
      return next.sort((a, b) => a.name.localeCompare(b.name));
    });
  }

  const activeClients = useMemo(
    () => clients.filter((c) => c.is_active),
    [clients],
  );

  const billableClients = useMemo(
    () =>
      activeClients.filter(
        (c) => monthActivityFraction(c, year, month) > 0,
      ),
    [activeClients, year, month],
  );

  const selectedDayEntries = useMemo(
    () => monthEntries.filter((e) => e.entry_date === selectedDate),
    [monthEntries, selectedDate],
  );

  const selectedDayCalendarEvents = useMemo(
    () =>
      monthCalendarEvents.filter(
        (e) => localDateIso(new Date(e.occurrence_start)) === selectedDate,
      ),
    [monthCalendarEvents, selectedDate],
  );

  // No logging after a client's end date, but hours already there stay visible,
  // since they still count toward the month.
  const selectedDayClients = useMemo(
    () =>
      billableClients.filter(
        (c) =>
          !hasEndedBy(c, selectedDate) ||
          selectedDayEntries.some((e) => e.client_id === c.id) ||
          selectedDayCalendarEvents.some((e) => e.client_id === c.id && !e.excluded),
      ),
    [billableClients, selectedDate, selectedDayEntries, selectedDayCalendarEvents],
  );

  return (
    <Toast.Provider>
      <div className={styles.page}>
        <header className={styles.header}>
          <svg
            viewBox={LOGO_VIEWBOX}
            className="brand-logo"
            style={{ height: "1.75rem", width: "auto" }}
            aria-label="Skeptic"
          >
            {LOGO_PATHS.map((p, i) => (
              <path key={i} d={p.d} fill={p.fill} />
            ))}
          </svg>
        </header>
        <div className={styles.grid}>
          <MonthCalendar
            year={year}
            month={month}
            entries={monthEntries}
            calendarEvents={monthCalendarEvents}
            selectedDate={selectedDate}
            isLoading={isLoadingMonth}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onSelectDay={handleSelectDay}
          />
          <DayPanel
            key={selectedDate}
            selectedDate={selectedDate}
            activeClients={selectedDayClients}
            dayEntries={selectedDayEntries}
            dayCalendarEvents={selectedDayCalendarEvents}
            onSaved={handleEntriesSaved}
            onCalendarEventUpdated={handleCalendarEventUpdated}
          />
          <ClientList
            clients={clients}
            activeClients={billableClients}
            monthEntries={monthEntries}
            monthCalendarEvents={monthCalendarEvents}
            year={year}
            month={month}
            onClientSaved={handleClientSaved}
          />
        </div>
      </div>
      <Toast.Portal>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
