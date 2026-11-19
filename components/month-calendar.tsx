"use client";

import { useMemo } from "react";
import { NavArrowLeft, NavArrowRight } from "iconoir-react";
import { Button, Text } from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import { buildMonthGrid, formatMonthHeading, localDateIso, todayIso } from "@/lib/dates";
import styles from "@/components/month-calendar.module.css";

type Entry = Tables<"time_entries">;
type CalendarEvent = Tables<"calendar_events">;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function MonthCalendar({
  year,
  month,
  entries,
  calendarEvents,
  selectedDate,
  isLoading,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
}: {
  year: number;
  month: number;
  entries: Entry[];
  calendarEvents: CalendarEvent[];
  selectedDate: string;
  isLoading: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDay: (iso: string, year: number, month: number) => void;
}) {
  const grid = useMemo(() => buildMonthGrid(year, month), [year, month]);
  const today = todayIso();

  const daysWithHours = useMemo(() => {
    const set = new Set<string>();
    for (const entry of entries) {
      if (entry.hours > 0) set.add(entry.entry_date);
    }
    for (const event of calendarEvents) {
      if (!event.excluded) set.add(localDateIso(new Date(event.occurrence_start)));
    }
    return set;
  }, [entries, calendarEvents]);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <Text style={{ font: "var(--sk-typography-heading-3-medium)" }}>
          {formatMonthHeading(year, month)}
        </Text>
        <div className={styles.nav}>
          <Button icon label="Previous month" variant="outline" onClick={onPrevMonth}>
            <NavArrowLeft />
          </Button>
          <Button icon label="Next month" variant="outline" onClick={onNextMonth}>
            <NavArrowRight />
          </Button>
        </div>
      </div>

      <div className={styles.grid} data-loading={isLoading}>
        {WEEKDAYS.map((w) => (
          <Text key={w} render={<div />} variant="muted" size="xs" weight="medium" className={styles.weekday}>
            {w}
          </Text>
        ))}
        {grid.map((d) => {
          const isToday = d.iso === today;
          const isSelected = d.iso === selectedDate;
          const hasHours = daysWithHours.has(d.iso);
          return (
            <button
              key={d.iso}
              onClick={() => {
                const [y, m] = d.iso.split("-").map(Number);
                onSelectDay(d.iso, y, m);
              }}
              className={styles.day}
              data-selected={isSelected}
              data-today={isToday}
              data-out-of-month={!d.inMonth}
            >
              {d.day}
              {hasHours ? <span className={styles.dot} /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
