import { jsx as _jsx } from "react/jsx-runtime";
import { Calendar } from "iconoir-react";
import { TextField } from "./TextField.js";
export function Default() {
    return _jsx(TextField, { label: "Label", optional: true, placeholder: "Text field value" });
}
export function WithHelperText() {
    return (_jsx(TextField, { label: "Label", optional: true, placeholder: "Text field value", helperText: "Helper text" }));
}
export function WithIconAndClear() {
    return (_jsx(TextField, { label: "Label", optional: true, infoText: "Info text", icon: _jsx(Calendar, {}), defaultValue: "Text field value", helperText: "Helper text", onClear: () => { } }));
}
export function Disabled() {
    return _jsx(TextField, { label: "Label", icon: _jsx(Calendar, {}), defaultValue: "Text field value", disabled: true });
}
export function Error() {
    return (_jsx(TextField, { label: "Label", icon: _jsx(Calendar, {}), defaultValue: "Text field value", error: true, errorMessage: "Error message", onClear: () => { } }));
}
