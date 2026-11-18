import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Checkbox } from "./Checkbox.js";
export function Standalone() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { defaultChecked: true }), "Accept terms and conditions"] }));
}
export function Indeterminate() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { indeterminate: true }), "Select all"] }));
}
export function Disabled() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { disabled: true }), "Disabled"] }));
}
export function CircleShape() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { shape: "circle", defaultChecked: true }), "Rounded checkbox"] }));
}
