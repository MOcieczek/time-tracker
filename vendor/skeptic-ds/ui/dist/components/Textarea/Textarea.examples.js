import { jsx as _jsx } from "react/jsx-runtime";
import { Textarea } from "./Textarea.js";
export function Standalone() {
    return _jsx(Textarea, { placeholder: "Placeholder", "aria-label": "Label" });
}
export function Disabled() {
    return _jsx(Textarea, { placeholder: "Placeholder", "aria-label": "Label", disabled: true });
}
