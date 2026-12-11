import * as React from "react";
export interface CalendarProps extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> {
    /** The selected date (controlled). */
    value?: Date | null;
    /** The selected date (uncontrolled). @default null */
    defaultValue?: Date | null;
    onValueChange?: (date: Date) => void;
    /** Any date within the visible month (controlled). */
    month?: Date;
    /** Any date within the initially visible month. @default `value` ?? today */
    defaultMonth?: Date;
    onMonthChange?: (month: Date) => void;
    /** A date for which this returns `true` can't be selected. */
    isDateDisabled?: (date: Date) => boolean;
    /** Locale for the month, weekday and day names. @default "en-US" */
    locale?: string;
    /** First column of the week, from 0 (Sunday) to 6 (Saturday). @default 0 */
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /** Accessible name of the previous-month button. @default "Previous month" */
    previousMonthLabel?: string;
    /** Accessible name of the next-month button. @default "Next month" */
    nextMonthLabel?: string;
}
/** A month of days to pick one from. For a date field, open it from a `Popover`. */
export declare const Calendar: React.ForwardRefExoticComponent<Omit<CalendarProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Calendar.d.ts.map