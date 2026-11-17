"use client";

import { useState } from "react";
import type { Tables } from "@/lib/database.types";
import { formatDayHeading } from "@/lib/dates";
import { formatHours } from "@/lib/billing";
import {
  saveDayEntries,
  setCalendarEventClient,
  setCalendarEventExcluded,
  setCalendarEventHours,
} from "@/app/actions";

type Client = Tables<"clients">;
type Entry = Tables<"time_entries">;
type CalendarEvent = Tables<"calendar_events">;

export function DayPanel({
  selectedDate,
  activeClients,
  dayEntries,
  dayCalendarEvents,
  onSaved,
  onCalendarEventUpdated,
}: {
  selectedDate: string | null;
  activeClients: Client[];
  dayEntries: Entry[];
  dayCalendarEvents: CalendarEvent[];
  onSaved: (dateIso: string, saved: Entry[]) => void;
  onCalendarEventUpdated: (updated: CalendarEvent) => void;
}) {
  const [inputs, setInputs] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const entry of dayEntries) {
      initial[entry.client_id] = String(entry.hours);
    }
    return initial;
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const [eventHoursInputs, setEventHoursInputs] = useState<
    Record<string, string>
  >(() => {
    const initial: Record<string, string> = {};
    for (const event of dayCalendarEvents) {
      initial[event.id] = String(event.hours);
    }
    return initial;
  });
  const [savingEventId, setSavingEventId] = useState<string | null>(null);

  async function handleEventHoursBlur(event: CalendarEvent) {
    const raw = eventHoursInputs[event.id] ?? "";
    const value = Number.parseFloat(raw);
    if (!Number.isFinite(value) || value < 0 || value === event.hours) return;
    setSavingEventId(event.id);
    const result = await setCalendarEventHours(event.id, value);
    setSavingEventId(null);
    if (result.ok) onCalendarEventUpdated(result.data);
  }

  async function handleEventClientChange(event: CalendarEvent, clientId: string) {
    setSavingEventId(event.id);
    const result = await setCalendarEventClient(event.id, clientId);
    setSavingEventId(null);
    if (result.ok) onCalendarEventUpdated(result.data);
  }

  async function handleEventExclude(event: CalendarEvent) {
    setSavingEventId(event.id);
    const result = await setCalendarEventExcluded(event.id, true);
    setSavingEventId(null);
    if (result.ok) onCalendarEventUpdated(result.data);
  }

  const manualTotal = activeClients.reduce((sum, client) => {
    const value = Number.parseFloat(inputs[client.id] ?? "");
    return sum + (Number.isFinite(value) ? value : 0);
  }, 0);

  const calendarTotal = dayCalendarEvents.reduce((sum, event) => {
    if (event.client_id === null || event.excluded) return sum;
    const raw = eventHoursInputs[event.id] ?? String(event.hours);
    const value = Number.parseFloat(raw);
    return sum + (Number.isFinite(value) ? value : 0);
  }, 0);

  const total = manualTotal + calendarTotal;

  const unassignedEvents = dayCalendarEvents.filter(
    (e) => e.client_id === null && !e.excluded,
  );

  async function handleSave() {
    if (!selectedDate) return;
    setIsSaving(true);
    setError(null);
    const rows = activeClients.map((client) => {
      const raw = inputs[client.id] ?? "";
      const value = Number.parseFloat(raw);
      return {
        clientId: client.id,
        hours: Number.isFinite(value) && value > 0 ? value : null,
      };
    });
    const result = await saveDayEntries(selectedDate, rows);
    setIsSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onSaved(selectedDate, result.data);
    setSavedAt(Date.now());
  }

  if (!selectedDate) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="mb-3 text-sm font-medium text-muted">
          Select a day
        </h2>
        <ul className="flex flex-col gap-2">
          {[0, 1, 2].map((i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-xl border border-dashed border-line px-3 py-2.5"
            >
              <span className="h-3 w-24 rounded bg-bg" />
              <span className="h-8 w-16 rounded-lg bg-bg" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (activeClients.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="mb-1 text-sm font-medium">
          {formatDayHeading(selectedDate)}
        </h2>
        <p className="mt-4 text-sm text-muted">
          Add a client to start logging hours.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4">
      <h2 className="mb-3 text-sm font-medium">
        {formatDayHeading(selectedDate)}
      </h2>

      <ul className="flex flex-col gap-1.5">
        {activeClients.map((client) => {
          const clientEvents = dayCalendarEvents.filter(
            (e) => e.client_id === client.id && !e.excluded,
          );
          return (
            <li key={client.id} className="flex flex-col gap-1 rounded-xl px-3 py-1.5">
              {clientEvents.length > 0 ? (
                <ul className="flex flex-col gap-1 pb-1">
                  {clientEvents.map((event) => (
                    <li
                      key={event.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="min-w-0 flex-1 truncate text-xs text-muted">
                        {event.title}
                      </span>
                      <input
                        type="number"
                        step={0.25}
                        min={0}
                        max={24}
                        inputMode="decimal"
                        value={eventHoursInputs[event.id] ?? ""}
                        onChange={(e) =>
                          setEventHoursInputs((prev) => ({
                            ...prev,
                            [event.id]: e.target.value,
                          }))
                        }
                        onBlur={() => handleEventHoursBlur(event)}
                        disabled={savingEventId === event.id}
                        className="h-7 w-20 rounded-lg border border-line bg-bg px-2 text-right text-xs tabular-nums outline-none focus:border-accent disabled:opacity-50"
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 flex-1 truncate text-sm">
                  {client.name}
                </span>
                <input
                  type="number"
                  step={0.25}
                  min={0}
                  max={24}
                  inputMode="decimal"
                  value={inputs[client.id] ?? ""}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [client.id]: e.target.value }))
                  }
                  placeholder="0"
                  className="h-9 w-20 rounded-lg border border-line bg-bg px-2 text-right text-sm tabular-nums outline-none focus:border-accent"
                />
              </div>
            </li>
          );
        })}
      </ul>

      {unassignedEvents.length > 0 ? (
        <div className="mt-3 border-t border-line pt-3">
          <h3 className="mb-1.5 px-3 text-xs font-medium text-muted">
            Unassigned
          </h3>
          <ul className="flex flex-col gap-1.5">
            {unassignedEvents.map((event) => (
              <li
                key={event.id}
                className="flex flex-col gap-1.5 rounded-xl px-3 py-1.5"
              >
                <span className="truncate text-sm">{event.title}</span>
                <div className="flex items-center gap-2">
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) handleEventClientChange(event, e.target.value);
                    }}
                    disabled={savingEventId === event.id}
                    className="h-8 flex-1 rounded-lg border border-line bg-bg px-2 text-xs outline-none focus:border-accent disabled:opacity-50"
                  >
                    <option value="" disabled>
                      Assign to…
                    </option>
                    {activeClients.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => handleEventExclude(event)}
                    disabled={savingEventId === event.id}
                    className="h-8 shrink-0 rounded-lg border border-line px-2 text-xs text-muted hover:border-accent hover:text-accent disabled:opacity-50"
                  >
                    Not this client
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-3 flex items-center justify-between border-t border-line px-3 pt-3 text-sm font-medium">
        <span className="text-muted">Total</span>
        <span className="tabular-nums">{formatHours(total)} h</span>
      </div>

      {error ? <p className="mt-2 px-3 text-xs text-danger">{error}</p> : null}

      <div className="mt-auto pt-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="h-10 w-full rounded-full bg-accent text-sm font-medium text-accent-ink disabled:opacity-50"
        >
          {isSaving ? "Saving…" : "Save"}
        </button>
        {savedAt ? <p className="mt-2 px-1 text-xs text-ok">Saved</p> : null}
      </div>
    </div>
  );
}
