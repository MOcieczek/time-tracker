import { jsx as _jsx } from "react/jsx-runtime";
import { Input } from "./Input.js";
export function Standalone() {
    return _jsx(Input, { placeholder: "Placeholder", "aria-label": "Label" });
}
export function Disabled() {
    return _jsx(Input, { placeholder: "Placeholder", "aria-label": "Label", disabled: true });
}
