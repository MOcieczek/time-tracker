import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Bold, Code, Italic, Link, List, NumberedListLeft, Quote, Strikethrough, Underline } from "iconoir-react";
import { Button } from "../Button/Button.js";
import styles from "./RichTextarea.module.css";
const TOOLBAR_ACTIONS = [
    { label: "Bold", Icon: Bold },
    { label: "Italic", Icon: Italic },
    { label: "Underline", Icon: Underline },
    { label: "Strikethrough", Icon: Strikethrough },
    { label: "Link", Icon: Link },
    { label: "Numbered list", Icon: NumberedListLeft },
    { label: "Bulleted list", Icon: List },
    { label: "Quote", Icon: Quote },
    { label: "Code", Icon: Code },
];
export const RichTextarea = React.forwardRef(function RichTextarea({ label, optional = false, helperText, error = false, errorMessage, onToolbarAction, id, disabled, className, ...otherProps }, forwardedRef) {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    return (_jsxs("div", { className: styles.Root, "data-slot": "rich-textarea", children: [label ? (_jsxs("div", { className: styles.LabelRow, children: [_jsx("label", { htmlFor: textareaId, className: styles.LabelText, children: label }), optional ? _jsx("span", { className: styles.Optional, children: "Optional" }) : null] })) : null, _jsxs("div", { className: [styles.Box, className].filter(Boolean).join(" "), "data-error": error ? "" : undefined, "data-disabled": disabled ? "" : undefined, children: [_jsx("div", { className: styles.Toolbar, role: "toolbar", "aria-label": "Formatting", children: TOOLBAR_ACTIONS.map(({ label: actionLabel, Icon: ActionIcon }) => (_jsx(Button, { icon: true, label: actionLabel, variant: "ghost", size: "sm", disabled: disabled, onClick: () => onToolbarAction?.(actionLabel), children: _jsx(ActionIcon, {}) }, actionLabel))) }), _jsx("textarea", { ref: forwardedRef, id: textareaId, className: styles.Control, disabled: disabled, "aria-invalid": error || undefined, ...otherProps })] }), error && errorMessage ? (_jsx("p", { className: styles.ErrorMessage, children: errorMessage })) : helperText ? (_jsx("p", { className: styles.HelperText, children: helperText })) : null] }));
});
