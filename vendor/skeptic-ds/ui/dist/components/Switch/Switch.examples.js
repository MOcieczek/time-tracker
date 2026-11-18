import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Switch } from "./Switch.js";
export function Standalone() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Switch, { defaultChecked: true }), "Notifications"] }));
}
export function Disabled() {
    return (_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Switch, { disabled: true }), "Disabled"] }));
}
