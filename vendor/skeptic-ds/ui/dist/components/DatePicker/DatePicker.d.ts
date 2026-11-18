import * as React from "react";
export interface DatePickerProps extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> {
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
}
export declare const DatePicker: React.ForwardRefExoticComponent<Omit<DatePickerProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=DatePicker.d.ts.map