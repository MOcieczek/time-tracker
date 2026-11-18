import { jsx as _jsx } from "react/jsx-runtime";
import { Calendar } from "iconoir-react";
import { TextField } from "./TextField.js";
export function Default() {
    return _jsx(TextField, { label: "Label", optional: true, placeholder: "Tue, May 16" });
}
export function WithHelperText() {
    return (_jsx(TextField, { label: "Label", optional: true, placeholder: "Tue, May 16", helperText: "Helper text" }));
}
export function WithIconAndClear() {
    return (_jsx(TextField, { label: "Label", optional: true, infoText: "Shown in your local timezone.", icon: _jsx(Calendar, {}), defaultValue: "Tue, May 16", helperText: "Helper text", onClear: () => { } }));
}
export function Disabled() {
    return _jsx(TextField, { label: "Label", icon: _jsx(Calendar, {}), defaultValue: "Tue, May 16", disabled: true });
}
export function Error() {
    return (_jsx(TextField, { label: "Label", icon: _jsx(Calendar, {}), defaultValue: "Tue, May 16", error: true, errorMessage: "Error message", onClear: () => { } }));
}
