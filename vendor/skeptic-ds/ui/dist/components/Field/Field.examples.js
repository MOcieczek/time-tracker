import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { InfoCircle } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Field } from "./Field.js";
export function Basic() {
    return (_jsxs(Field.Root, { name: "email", children: [_jsx(Field.Label, { children: "Email" }), _jsx(Field.Control, { type: "email", placeholder: "you@example.com" }), _jsx(Field.Description, { children: "We'll never share your email." })] }));
}
export function WithInfoAndOptional() {
    return (_jsxs(Field.Root, { name: "nickname", children: [_jsxs(Field.Label, { children: [_jsxs(Field.LabelText, { children: ["Nickname", _jsx(Icon, { size: "sm", label: "What is this for?", children: _jsx(InfoCircle, {}) })] }), _jsx(Field.Optional, { children: "Optional" })] }), _jsx(Field.Control, { placeholder: "What should we call you?" })] }));
}
export function WithError() {
    return (_jsxs(Field.Root, { name: "email", validationMode: "onChange", children: [_jsx(Field.Label, { children: "Email" }), _jsx(Field.Control, { type: "email", required: true, defaultValue: "not-an-email" }), _jsx(Field.Error, { match: "typeMismatch", children: "Enter a valid email address." })] }));
}
