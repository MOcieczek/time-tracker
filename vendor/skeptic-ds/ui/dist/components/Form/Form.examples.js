import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { Notice } from "../Notice/Notice.js";
import { Form } from "./Form.js";
/** Submit it empty to see the errors. */
export function Standalone() {
    return (_jsxs(Form, { onFormSubmit: () => { }, children: [_jsxs(Field.Root, { name: "first", children: [_jsx(Field.Label, { children: "Label 1" }), _jsx(Field.Control, { required: true, placeholder: "Placeholder" }), _jsx(Field.Error, { match: "valueMissing", children: "Error message" })] }), _jsxs(Field.Root, { name: "second", children: [_jsx(Field.Label, { children: "Label 2" }), _jsx(Field.Control, { required: true, placeholder: "Placeholder" }), _jsx(Field.Error, { match: "valueMissing", children: "Error message" })] }), _jsx(Button, { type: "submit", children: "Save" })] }));
}
/**
 * Errors that came back from a server: one per field, by name, and a `Notice`
 * for what went wrong with the whole form. A field's error goes when it's edited.
 */
export function WithServerErrors() {
    const [errors, setErrors] = React.useState({ first: "Error message" });
    return (_jsxs(Form, { errors: errors, onFormSubmit: () => setErrors({ first: "Error message" }), children: [_jsx(Notice, { variant: "danger", title: "Notice title", children: "Notice message" }), _jsxs(Field.Root, { name: "first", children: [_jsx(Field.Label, { children: "Label 1" }), _jsx(Field.Control, { defaultValue: "Text" }), _jsx(Field.Error, {})] }), _jsxs(Field.Root, { name: "second", children: [_jsx(Field.Label, { children: "Label 2" }), _jsx(Field.Control, { defaultValue: "Text" }), _jsx(Field.Error, {})] }), _jsx(Button, { type: "submit", children: "Save" })] }));
}
