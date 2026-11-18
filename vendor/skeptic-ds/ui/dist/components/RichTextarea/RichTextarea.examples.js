import { jsx as _jsx } from "react/jsx-runtime";
import { RichTextarea } from "./RichTextarea.js";
export function Default() {
    return _jsx(RichTextarea, { label: "Label", optional: true, placeholder: "Enter a description" });
}
export function WithHelperText() {
    return (_jsx(RichTextarea, { label: "Label", optional: true, placeholder: "Enter a description", helperText: "Helper text" }));
}
export function Disabled() {
    return (_jsx(RichTextarea, { label: "Label", placeholder: "Enter a description", disabled: true }));
}
export function Error() {
    return (_jsx(RichTextarea, { label: "Label", placeholder: "Enter a description", error: true, errorMessage: "Error message" }));
}
