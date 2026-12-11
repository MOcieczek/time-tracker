"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Calendar as CalendarIcon } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Calendar } from "../Calendar/Calendar.js";
import { Icon } from "../Icon/Icon.js";
import { Popover } from "../Popover/Popover.js";
import { TextField } from "../TextField/TextField.js";
import styles from "./DateField.module.css";
/** The local day as `yyyy-mm-dd`, which is what `<input type="date">` speaks. */
function toInputValue(date) {
    if (!date)
        return "";
    const pad = (part, length) => String(part).padStart(length, "0");
    return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`;
}
function fromInputValue(value) {
    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day)
        return null;
    const date = new Date(2000, month - 1, day);
    date.setFullYear(year, month - 1, day); // `new Date(24, …)` would mean 1924
    return date;
}
/**
 * A `TextField` for a date: type it, or pick it from a `Calendar`. The browser
 * shows the typed date in the person's own format, and a form submits it as
 * `yyyy-mm-dd`. `locale` only affects the calendar.
 */
export const DateField = React.forwardRef(function DateField({ value, defaultValue = null, onValueChange, min, max, calendarLabel = "Choose a date", locale, weekStartsOn, previousMonthLabel, nextMonthLabel, disabled, readOnly, className, ...otherProps }, forwardedRef) {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const [open, setOpen] = React.useState(false);
    const date = value !== undefined ? value : uncontrolledValue;
    function change(next) {
        if (value === undefined)
            setUncontrolledValue(next);
        onValueChange?.(next);
    }
    return (_jsx(TextField, { ref: forwardedRef, ...otherProps, type: "date", className: [styles.Root, className].filter(Boolean).join(" "), disabled: disabled, readOnly: readOnly, min: toInputValue(min) || undefined, max: toInputValue(max) || undefined, value: toInputValue(date), onChange: (event) => change(fromInputValue(event.target.value)), trailing: _jsxs(Popover.Root, { open: open, onOpenChange: setOpen, children: [_jsx(Popover.Trigger, { disabled: disabled || readOnly, render: _jsx(Button, { icon: true, label: calendarLabel, variant: "ghost", size: "sm", children: _jsx(Icon, { size: "sm", children: _jsx(CalendarIcon, {}) }) }) }), _jsx(Popover.Portal, { children: _jsx(Popover.Positioner, { align: "end", sideOffset: 8, children: _jsx(Popover.Popup, { className: styles.Popup, "aria-label": calendarLabel, children: _jsx(Calendar, { value: date, onValueChange: (next) => {
                                    change(next);
                                    setOpen(false);
                                }, isDateDisabled: (day) => {
                                    const key = toInputValue(day);
                                    return Boolean((min && key < toInputValue(min)) || (max && key > toInputValue(max)));
                                }, locale: locale, weekStartsOn: weekStartsOn, previousMonthLabel: previousMonthLabel, nextMonthLabel: nextMonthLabel }) }) }) })] }) }));
});
