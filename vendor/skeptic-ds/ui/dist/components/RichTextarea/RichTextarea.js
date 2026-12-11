"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { Bold, Code, Italic, Link, List, NumberedListLeft, Quote, Strikethrough, Underline, } from "iconoir-react";
import { Field } from "../Field/Field.js";
import { Toolbar } from "../Toolbar/Toolbar.js";
import styles from "./RichTextarea.module.css";
const TOOLBAR_ACTIONS = [
    { action: "Bold", Icon: Bold },
    { action: "Italic", Icon: Italic },
    { action: "Underline", Icon: Underline },
    { action: "Strikethrough", Icon: Strikethrough },
    { action: "Link", Icon: Link },
    { action: "Numbered list", Icon: NumberedListLeft },
    { action: "Bulleted list", Icon: List },
    { action: "Quote", Icon: Quote },
    { action: "Code", Icon: Code },
];
/**
 * A labelled textarea with a formatting toolbar. `className` and `style` apply
 * to the whole field, every other prop to the `<textarea>`.
 */
export const RichTextarea = React.forwardRef(function RichTextarea({ label, optional = false, helperText, error = false, errorMessage, onToolbarAction, toolbarLabel = "Formatting", actionLabels, name, disabled, className, style, ...otherProps }, forwardedRef) {
    const showErrorMessage = error && Boolean(errorMessage);
    return (_jsxs(Field.Root, { className: [styles.Root, className].filter(Boolean).join(" "), style: style, "data-slot": "rich-textarea", name: name, disabled: disabled, invalid: error || undefined, children: [label ? (_jsxs("div", { className: styles.LabelRow, children: [_jsx(Field.Label, { children: label }), optional ? (_jsx(Field.Optional, { children: optional === true ? "Optional" : optional })) : null] })) : null, _jsxs("div", { className: styles.Box, children: [_jsx(Toolbar, { className: styles.Toolbar, "aria-label": toolbarLabel, disabled: disabled, children: TOOLBAR_ACTIONS.map(({ action, Icon: ActionIcon }) => (_jsx(Toolbar.Button, { icon: true, label: actionLabels?.[action] ?? action, onClick: () => onToolbarAction?.(action), children: _jsx(ActionIcon, {}) }, action))) }), _jsx(BaseField.Control, { ref: forwardedRef, render: _jsx("textarea", {}), "data-slot": "rich-textarea-input", ...otherProps, className: styles.Control })] }), helperText && !showErrorMessage ? (_jsx(Field.Description, { children: helperText })) : null, showErrorMessage ? _jsx(Field.Error, { match: true, children: errorMessage }) : _jsx(Field.Error, {})] }));
});
