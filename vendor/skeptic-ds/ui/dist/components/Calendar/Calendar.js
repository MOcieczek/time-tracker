"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { NavArrowLeft, NavArrowRight } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import styles from "./Calendar.module.css";
function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}
function addMonths(date, amount) {
    return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}
function addDays(date, amount) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}
/** The same day of another month, or that month's last day if it's shorter. */
function addMonthsClamped(date, amount) {
    const target = addMonths(date, amount);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return addDays(target, Math.min(date.getDate(), lastDay) - 1);
}
function isSameDay(a, b) {
    return (a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate());
}
/** Six whole weeks, covering `month` and the days either side of it. */
function buildGrid(month, weekStartsOn) {
    const first = startOfMonth(month);
    const gridStart = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
    return Array.from({ length: 42 }, (_, i) => {
        const date = addDays(gridStart, i);
        return { date, outside: date.getMonth() !== month.getMonth() };
    });
}
/** A month of days to pick one from. For a date field, open it from a `Popover`. */
export const Calendar = React.forwardRef(function Calendar({ value, defaultValue = null, onValueChange, month, defaultMonth, onMonthChange, isDateDisabled, locale = "en-US", weekStartsOn = 0, previousMonthLabel = "Previous month", nextMonthLabel = "Next month", className, ...otherProps }, forwardedRef) {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const selected = value !== undefined ? value : uncontrolledValue;
    const [uncontrolledMonth, setUncontrolledMonth] = React.useState(() => startOfMonth(defaultMonth ?? selected ?? new Date()));
    const visibleMonth = month !== undefined ? startOfMonth(month) : uncontrolledMonth;
    const today = new Date();
    // When the consumer moves `value` to another day, show that day's month.
    const valueDay = value ? addDays(value, 0).getTime() : null;
    const [shownValueDay, setShownValueDay] = React.useState(valueDay);
    if (valueDay !== shownValueDay) {
        setShownValueDay(valueDay);
        if (value && month === undefined)
            setUncontrolledMonth(startOfMonth(value));
    }
    const gridRef = React.useRef(null);
    // The day the arrow keys last moved to, and whether it's still owed focus.
    const [cursor, setCursor] = React.useState(null);
    const focusPending = React.useRef(false);
    React.useEffect(() => {
        if (!focusPending.current)
            return;
        focusPending.current = false;
        gridRef.current?.querySelector('button[tabindex="0"]')?.focus();
    });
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
    /** Arrow keys move by day and week, Home/End within the week, PageUp/PageDown by month. */
    function handleDayKeyDown(event, date) {
        const column = (date.getDay() - weekStartsOn + 7) % 7;
        const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
        const target = {
            ArrowLeft: addDays(date, -forward),
            ArrowRight: addDays(date, forward),
            ArrowUp: addDays(date, -7),
            ArrowDown: addDays(date, 7),
            Home: addDays(date, -column),
            End: addDays(date, 6 - column),
            PageUp: addMonthsClamped(date, -1),
            PageDown: addMonthsClamped(date, 1),
        };
        let next = target[event.key];
        if (!next)
            return;
        event.preventDefault();
        // Step over disabled days, giving up after a year of them.
        const step = event.key === "End" || (event.key !== "Home" && next < date) ? -1 : 1;
        for (let i = 0; isDateDisabled?.(next); i++) {
            if (i === 366)
                return;
            next = addDays(next, step);
        }
        setCursor(next);
        focusPending.current = true;
        if (startOfMonth(next).getTime() !== visibleMonth.getTime())
            goToMonth(startOfMonth(next));
    }
    const cells = buildGrid(visibleMonth, weekStartsOn);
    const monthLabel = visibleMonth.toLocaleDateString(locale, { month: "long", year: "numeric" });
    // Only one day is in the tab order; the arrow keys reach the rest.
    const enabledDays = cells
        .filter(({ date, outside }) => !outside && !isDateDisabled?.(date))
        .map(({ date }) => date);
    const tabStop = [cursor, selected, today]
        .map((date) => date && enabledDays.find((day) => isSameDay(day, date)))
        .find(Boolean) ?? enabledDays[0];
    return (_jsxs("div", { ref: forwardedRef, className: [styles.Root, className].filter(Boolean).join(" "), "data-slot": "calendar", ...otherProps, children: [_jsxs("div", { className: styles.Nav, "data-slot": "calendar-nav", children: [_jsx(Button, { icon: true, label: previousMonthLabel, variant: "ghost", size: "sm", onClick: () => goToMonth(addMonths(visibleMonth, -1)), children: _jsx(Icon, { size: "sm", className: styles.NavIcon, children: _jsx(NavArrowLeft, {}) }) }), _jsx("p", { className: styles.MonthLabel, "aria-live": "polite", children: monthLabel }), _jsx(Button, { icon: true, label: nextMonthLabel, variant: "ghost", size: "sm", onClick: () => goToMonth(addMonths(visibleMonth, 1)), children: _jsx(Icon, { size: "sm", className: styles.NavIcon, children: _jsx(NavArrowRight, {}) }) })] }), _jsx("div", { className: styles.Weekdays, "data-slot": "calendar-weekdays", "aria-hidden": "true", children: cells.slice(0, 7).map(({ date }) => (_jsx("span", { className: styles.Weekday, children: date.toLocaleDateString(locale, { weekday: "short" }).slice(0, 2) }, date.getDay()))) }), _jsx("div", { ref: gridRef, className: styles.Grid, "data-slot": "calendar-grid", children: cells.map(({ date, outside }) => {
                    const disabled = isDateDisabled?.(date) ?? false;
                    const isSelected = selected !== null && isSameDay(date, selected);
                    const isToday = isSameDay(date, today);
                    return (_jsx("button", { type: "button", className: styles.Day, "data-slot": "calendar-day", "data-outside": outside ? "" : undefined, "data-selected": isSelected ? "" : undefined, "data-today": isToday ? "" : undefined, "data-disabled": disabled ? "" : undefined, disabled: disabled, tabIndex: tabStop && isSameDay(date, tabStop) ? 0 : -1, "aria-current": isToday ? "date" : undefined, "aria-pressed": isSelected, "aria-label": date.toLocaleDateString(locale, {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                        }), onClick: () => {
                            setCursor(date);
                            selectDate(date);
                        }, onKeyDown: (event) => handleDayKeyDown(event, date), children: date.getDate() }, date.getTime()));
                }) })] }));
});
