import * as React from "react";
import { type CalendarProps } from "../Calendar/Calendar.js";
import { type TextFieldProps } from "../TextField/TextField.js";
export interface DateFieldProps extends Omit<TextFieldProps, "value" | "defaultValue" | "onChange" | "min" | "max" | "type" | "onClear" | "clearLabel" | "trailing" | "render">, Pick<CalendarProps, "locale" | "weekStartsOn" | "previousMonthLabel" | "nextMonthLabel"> {
    /** The date (controlled). */
    value?: Date | null;
    /** The date (uncontrolled). @default null */
    defaultValue?: Date | null;
    /** Called with `null` while the typed date is incomplete. */
    onValueChange?: (date: Date | null) => void;
    /** Earliest allowed day. */
    min?: Date;
    /** Latest allowed day. */
    max?: Date;
    /** Accessible name of the button that opens the calendar. @default "Choose a date" */
    calendarLabel?: string;
}
/**
 * A `TextField` for a date: type it, or pick it from a `Calendar`. The browser
 * shows the typed date in the person's own format, and a form submits it as
 * `yyyy-mm-dd`. `locale` only affects the calendar.
 */
export declare const DateField: React.ForwardRefExoticComponent<Omit<DateFieldProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=DateField.d.ts.map