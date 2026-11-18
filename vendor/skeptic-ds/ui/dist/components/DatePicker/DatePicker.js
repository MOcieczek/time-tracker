import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { NavArrowLeft, NavArrowRight } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import styles from "./DatePicker.module.css";
const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}
function addMonths(date, amount) {
    return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}
function isSameDay(a, b) {
    return (a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate());
}
function buildGrid(month) {
    const first = startOfMonth(month);
    const gridStart = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay());
    return Array.from({ length: 42 }, (_, i) => {
        const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
        return { date, outside: date.getMonth() !== month.getMonth() };
    });
}
export const DatePicker = React.forwardRef(function DatePicker({ value, defaultValue = null, onValueChange, month, defaultMonth, onMonthChange, isDateDisabled, className, ...otherProps }, forwardedRef) {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const selected = value !== undefined ? value : uncontrolledValue;
    const [uncontrolledMonth, setUncontrolledMonth] = React.useState(() => startOfMonth(defaultMonth ?? selected ?? new Date()));
    const visibleMonth = month !== undefined ? startOfMonth(month) : uncontrolledMonth;
    const today = React.useMemo(() => new Date(), []);
    function goToMonth(next) {
        if (month === undefined)
            setUncontrolledMonth(next);
        onMonthChange?.(next);
    }
    function selectDate(date) {
        if (isDateDisabled?.(date))
            return;
        if (value === undefined)
            setUncontrolledValue(date);
        onValueChange?.(date);
        if (date.getMonth() !== visibleMonth.getMonth() ||
            date.getFullYear() !== visibleMonth.getFullYear()) {
            goToMonth(startOfMonth(date));
        }
    }
    const cells = React.useMemo(() => buildGrid(visibleMonth), [visibleMonth]);
    const monthLabel = visibleMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    return (_jsxs("div", { ref: forwardedRef, className: [styles.Root, className].filter(Boolean).join(" "), "data-slot": "date-picker", ...otherProps, children: [_jsxs("div", { className: styles.Nav, "data-slot": "date-picker-nav", children: [_jsx(Button, { icon: true, label: "Previous month", variant: "ghost", size: "sm", onClick: () => goToMonth(addMonths(visibleMonth, -1)), children: _jsx(Icon, { size: "sm", className: styles.NavIcon, children: _jsx(NavArrowLeft, {}) }) }), _jsx("p", { className: styles.MonthLabel, children: monthLabel }), _jsx(Button, { icon: true, label: "Next month", variant: "ghost", size: "sm", onClick: () => goToMonth(addMonths(visibleMonth, 1)), children: _jsx(Icon, { size: "sm", className: styles.NavIcon, children: _jsx(NavArrowRight, {}) }) })] }), _jsx("div", { className: styles.Weekdays, "data-slot": "date-picker-weekdays", "aria-hidden": "true", children: WEEKDAY_LABELS.map((weekdayLabel) => (_jsx("span", { className: styles.Weekday, children: weekdayLabel }, weekdayLabel))) }), _jsx("div", { className: styles.Grid, "data-slot": "date-picker-grid", children: cells.map(({ date, outside }) => {
                    const disabled = isDateDisabled?.(date) ?? false;
                    const isSelected = selected !== null && selected !== undefined && isSameDay(date, selected);
                    const isToday = isSameDay(date, today);
                    return (_jsx("button", { type: "button", className: styles.Day, "data-slot": "date-picker-day", "data-outside": outside ? "" : undefined, "data-selected": isSelected ? "" : undefined, "data-today": isToday ? "" : undefined, "data-disabled": disabled ? "" : undefined, disabled: disabled, "aria-current": isToday ? "date" : undefined, "aria-pressed": isSelected, "aria-label": date.toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                        }), onClick: () => selectDate(date), children: date.getDate() }, date.toISOString()));
                }) })] }));
});
