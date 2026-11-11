"use client";

import { useMemo } from "react";
import type { Tables } from "@/lib/database.types";
import { buildMonthGrid, formatMonthHeading, localDateIso, todayIso } from "@/lib/dates";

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
  selectedDate: string | null;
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
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium">
          {formatMonthHeading(year, month)}
        </h2>
        <div className="flex items-center gap-1">
          <button
            onClick={onPrevMonth}
            aria-label="Previous month"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-bg"
          >
            ‹
          </button>
          <button
            onClick={onNextMonth}
            aria-label="Next month"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-bg"
          >
            ›
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-7 gap-1 text-center transition-opacity ${isLoading ? "opacity-50" : ""}`}
      >
        {WEEKDAYS.map((w) => (
          <div key={w} className="pb-2 text-xs font-medium text-muted">
            {w}
          </div>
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
              className={[
                "relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm",
                isSelected
                  ? "bg-accent text-accent-ink"
                  : [
                      d.inMonth ? "text-ink" : "text-muted/50",
                      isToday ? "border border-accent" : "hover:bg-bg",
                    ].join(" "),
              ].join(" ")}
            >
              {d.day}
              {hasHours ? (
                <span
                  className={[
                    "absolute bottom-1.5 h-1 w-1 rounded-full",
                    isSelected ? "bg-accent-ink" : "bg-accent",
                  ].join(" ")}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
