import { jsx as _jsx } from "react/jsx-runtime";
import { Textarea } from "./Textarea.js";
export function Standalone() {
    return _jsx(Textarea, { placeholder: "Write something\u2026", "aria-label": "Message" });
}
export function Disabled() {
    return _jsx(Textarea, { placeholder: "Disabled", "aria-label": "Disabled textarea", disabled: true });
}
