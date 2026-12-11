import { jsx as _jsx } from "react/jsx-runtime";
import { RichTextarea } from "./RichTextarea.js";
export function Default() {
    return _jsx(RichTextarea, { label: "Label", optional: true, placeholder: "Placeholder" });
}
export function WithHelperText() {
    return (_jsx(RichTextarea, { label: "Label", optional: true, placeholder: "Placeholder", helperText: "Helper text" }));
}
export function Disabled() {
    return (_jsx(RichTextarea, { label: "Label", placeholder: "Placeholder", disabled: true }));
}
export function Error() {
    return (_jsx(RichTextarea, { label: "Label", placeholder: "Placeholder", error: true, errorMessage: "Error message" }));
}
