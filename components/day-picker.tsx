"use client";

import { useState } from "react";
import { NavArrowDown } from "iconoir-react";
import { Button, Calendar, Icon, Popover } from "@skeptic-ds/ui";
import { dateToIso, formatDayTitle, isoToDate } from "@/lib/dates";
import styles from "@/components/day-picker.module.css";

/** The chosen day as a title that opens a calendar. */
export function DayPicker({
  date,
  today,
  onChange,
}: {
  date: string;
  today: string;
  onChange: (date: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        render={
          <Button variant="ghost" className={styles.trigger}>
            {formatDayTitle(date, today)}
            <Icon size="sm">
              <NavArrowDown />
            </Icon>
          </Button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner align="start" sideOffset={4}>
          <Popover.Popup aria-label="Choose another day" className={styles.popup}>
            <Calendar
              locale="en-GB"
              weekStartsOn={1}
              value={isoToDate(date)}
              onValueChange={(next) => {
                onChange(dateToIso(next));
                setOpen(false);
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
