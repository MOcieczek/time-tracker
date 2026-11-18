import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { Form } from "./Form.js";
export function Standalone() {
    return (_jsxs(Form, { style: { maxWidth: 320 }, onSubmit: (event) => {
            event.preventDefault();
        }, children: [_jsxs(Field.Root, { name: "email", children: [_jsx(Field.Label, { children: "Email" }), _jsx(Field.Control, { type: "email", required: true, placeholder: "you@example.com" }), _jsx(Field.Error, { match: "valueMissing", children: "Email is required." })] }), _jsx(Button, { type: "submit", children: "Submit" })] }));
}
export function WithServerErrors() {
    const [errors, setErrors] = React.useState({});
    return (_jsxs(Form, { style: { maxWidth: 320 }, errors: errors, onSubmit: (event) => {
            event.preventDefault();
            setErrors({ email: "This email is already taken." });
        }, children: [_jsxs(Field.Root, { name: "email", children: [_jsx(Field.Label, { children: "Email" }), _jsx(Field.Control, { type: "email", required: true, defaultValue: "taken@example.com" }), _jsx(Field.Error, {})] }), _jsx(Button, { type: "submit", children: "Submit" })] }));
}
