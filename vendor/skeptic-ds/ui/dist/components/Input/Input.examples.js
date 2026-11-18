import { jsx as _jsx } from "react/jsx-runtime";
import { Input } from "./Input.js";
export function Standalone() {
    return _jsx(Input, { placeholder: "Search\u2026", "aria-label": "Search" });
}
export function Disabled() {
    return _jsx(Input, { placeholder: "Disabled", "aria-label": "Disabled input", disabled: true });
}
