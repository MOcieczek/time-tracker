import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { InfoCircle } from "iconoir-react";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "../CheckboxGroup/CheckboxGroup.js";
import { Icon } from "../Icon/Icon.js";
import { Field } from "./Field.js";
export function Basic() {
    return (_jsxs(Field.Root, { name: "field", children: [_jsx(Field.Label, { children: "Label" }), _jsx(Field.Control, { placeholder: "Placeholder" }), _jsx(Field.Description, { children: "Field description" })] }));
}
export function WithInfoAndOptional() {
    return (_jsxs(Field.Root, { name: "field", children: [_jsxs(Field.Label, { children: [_jsxs(Field.LabelText, { children: ["Label", _jsx(Icon, { size: "sm", label: "More information", children: _jsx(InfoCircle, {}) })] }), _jsx(Field.Optional, { children: "Optional" })] }), _jsx(Field.Control, { placeholder: "Placeholder" })] }));
}
/** An error you decide on yourself: `invalid` on the root, `match` on the message. */
export function WithError() {
    return (_jsxs(Field.Root, { name: "field", invalid: true, children: [_jsx(Field.Label, { children: "Label" }), _jsx(Field.Control, { defaultValue: "Text" }), _jsx(Field.Error, { match: true, children: "Error message" })] }));
}
/** An error the field finds itself, when people leave it empty. */
export function Validated() {
    return (_jsxs(Field.Root, { name: "field", validationMode: "onBlur", children: [_jsx(Field.Label, { children: "Label" }), _jsx(Field.Control, { required: true, placeholder: "Placeholder" }), _jsx(Field.Error, { match: "valueMissing", children: "Error message" })] }));
}
/** One error for a whole group. Each choice needs its own `Field.Item`. */
export function GroupWithError() {
    return (_jsxs(Field.Root, { name: "options", invalid: true, children: [_jsx(Field.Label, { nativeLabel: false, render: _jsx("div", {}), children: "Group label" }), _jsx(CheckboxGroup, { children: ["Option 1", "Option 2"].map((option) => (_jsx(Field.Item, { children: _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { value: option }), option] }) }, option))) }), _jsx(Field.Error, { match: true, children: "Error message" })] }));
}
