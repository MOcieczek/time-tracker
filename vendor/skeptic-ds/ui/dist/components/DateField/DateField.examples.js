import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Stack } from "../Stack/Stack.js";
import { DateField } from "./DateField.js";
export function Default() {
    return _jsx(DateField, { label: "Date", style: { maxWidth: 240 } });
}
export function States() {
    return (_jsxs(Stack, { gap: "6", style: { maxWidth: 240 }, children: [_jsx(DateField, { label: "Date", defaultValue: new Date(2026, 4, 15), helperText: "Helper text" }), _jsx(DateField, { label: "Date", error: true, errorMessage: "Error message" }), _jsx(DateField, { label: "Date", defaultValue: new Date(2026, 4, 15), disabled: true })] }));
}
export function Limited() {
    return (_jsx(DateField, { label: "Date", defaultValue: new Date(2026, 4, 15), min: new Date(2026, 4, 10), max: new Date(2026, 4, 20), style: { maxWidth: 240 } }));
}
