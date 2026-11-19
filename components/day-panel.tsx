"use client";

import { useState } from "react";
import { NavArrowDown } from "iconoir-react";
import { Button, Heading, Icon, Input, Select, Text, Toast, useToastManager } from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import { formatDayHeading } from "@/lib/dates";
import { formatHours } from "@/lib/billing";
import {
  saveDayEntries,
  setCalendarEventClient,
  setCalendarEventExcluded,
  setCalendarEventHours,
} from "@/app/actions";
import styles from "@/components/day-panel.module.css";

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
  const toastManager = useToastManager();
  const [inputs, setInputs] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const entry of dayEntries) {
      initial[entry.client_id] = String(entry.hours);
    }
    return initial;
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    toastManager.add({ description: "Saved", timeout: 2000 });
  }

  if (!selectedDate) {
    return (
      <div className={styles.panel}>
        <Text variant="muted" size="sm" weight="medium" style={{ display: "block", marginBottom: "var(--sk-space-3)" }}>
          Select a day
        </Text>
        <ul className={styles.skeletonList}>
          {[0, 1, 2].map((i) => (
            <li key={i} className={styles.skeletonRow}>
              <span className={styles.skeletonLabel} />
              <span className={styles.skeletonValue} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (activeClients.length === 0) {
    return (
      <div className={styles.panel}>
        <Heading level={2} size={5}>
          {formatDayHeading(selectedDate)}
        </Heading>
        <Text variant="muted" size="sm" style={{ display: "block", marginTop: "var(--sk-space-4)" }}>
          Add a client to start logging hours.
        </Text>
      </div>
    );
  }

  return (
    <div className={`${styles.panel} ${styles.panelFill}`}>
      <Heading level={2} size={5} style={{ marginBottom: "var(--sk-space-3)" }}>
        {formatDayHeading(selectedDate)}
      </Heading>

      <ul className={styles.clientList}>
        {activeClients.map((client) => {
          const clientEvents = dayCalendarEvents.filter(
            (e) => e.client_id === client.id && !e.excluded,
          );
          return (
            <li key={client.id} className={styles.clientRow}>
              {clientEvents.length > 0 ? (
                <ul className={styles.eventList}>
                  {clientEvents.map((event) => (
                    <li key={event.id} className={styles.eventRow}>
                      <Text variant="muted" size="xs" className={styles.eventTitle}>
                        {event.title}
                      </Text>
                      <Input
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
                        style={{
                          width: 72,
                          height: 28,
                          flexShrink: 0,
                          textAlign: "right",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className={styles.clientHoursRow}>
                <Text size="sm" className={styles.clientName}>
                  {client.name}
                </Text>
                <Input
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
                  style={{
                    width: 72,
                    flexShrink: 0,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {unassignedEvents.length > 0 ? (
        <div className={styles.unassignedSection}>
          <Text variant="muted" size="xs" weight="medium" className={styles.unassignedHeading}>
            Unassigned
          </Text>
          <ul className={styles.unassignedList}>
            {unassignedEvents.map((event) => (
              <li key={event.id} className={styles.unassignedRow}>
                <Text size="sm" className={styles.unassignedTitle}>
                  {event.title}
                </Text>
                <div className={styles.unassignedControls}>
                  <Select.Root
                    items={activeClients.map((c) => ({ label: c.name, value: c.id }))}
                    onValueChange={(value) => {
                      if (value) handleEventClientChange(event, value as string);
                    }}
                    disabled={savingEventId === event.id}
                  >
                    <Select.Trigger className={styles.selectTrigger} aria-label="Assign to client">
                      <Select.Value placeholder="Assign to…" />
                      <Select.Icon>
                        <Icon size="sm">
                          <NavArrowDown />
                        </Icon>
                      </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Positioner sideOffset={4}>
                        <Select.Popup>
                          <Select.List>
                            {activeClients.map((client) => (
                              <Select.Item key={client.id} value={client.id}>
                                <Select.ItemText>{client.name}</Select.ItemText>
                              </Select.Item>
                            ))}
                          </Select.List>
                        </Select.Popup>
                      </Select.Positioner>
                    </Select.Portal>
                  </Select.Root>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEventExclude(event)}
                    disabled={savingEventId === event.id}
                  >
                    Not this client
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles.totalRow}>
        <Text variant="muted" size="sm" weight="medium">
          Total
        </Text>
        <Text size="sm" weight="medium" className={styles.tabularNums}>
          {formatHours(total)} h
        </Text>
      </div>

      {error ? (
        <Text variant="danger" size="xs" style={{ marginTop: "var(--sk-space-2)", padding: "0 var(--sk-space-5)" }}>
          {error}
        </Text>
      ) : null}

      <div className={styles.footer}>
        <Button onClick={handleSave} disabled={isSaving} style={{ width: "100%" }}>
          {isSaving ? "Saving…" : "Save"}
        </Button>
      </div>
    </div>
  );
}
