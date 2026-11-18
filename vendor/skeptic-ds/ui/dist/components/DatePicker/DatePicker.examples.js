import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { DatePicker } from "./DatePicker.js";
export function Uncontrolled() {
    return _jsx(DatePicker, { defaultMonth: new Date(2022, 4, 1), defaultValue: new Date(2022, 4, 7) });
}
export function Controlled() {
    const [value, setValue] = React.useState(new Date(2022, 4, 7));
    const [month, setMonth] = React.useState(new Date(2022, 4, 1));
    return (_jsx(DatePicker, { month: month, value: value, onValueChange: setValue, onMonthChange: setMonth }));
}
export function WithDisabledDates() {
    return (_jsx(DatePicker, { defaultMonth: new Date(2022, 4, 1), isDateDisabled: (date) => date.getDay() === 0 || date.getDay() === 6 }));
}
