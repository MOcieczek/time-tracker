"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { InfoCircle, Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { Popover } from "../Popover/Popover.js";
import styles from "./TextField.module.css";
/**
 * A complete labelled text field, assembled from `Field`. Use `Field` itself
 * for a layout this doesn't cover; don't wrap one in the other.
 *
 * `className` and `style` apply to the whole field, every other prop to the `<input>`.
 */
export const TextField = React.forwardRef(function TextField({ render, label, optional = false, infoText, infoLabel = "More info", helperText, error = false, errorMessage, icon, trailing, onClear, clearLabel = "Clear", name, disabled, className, style, ...otherProps }, forwardedRef) {
    const showErrorMessage = error && Boolean(errorMessage);
    const controlProps = mergeProps({ className: styles.Control, "data-slot": "text-field-input" }, otherProps);
    return (_jsxs(Field.Root, { className: [styles.Root, className].filter(Boolean).join(" "), style: style, "data-slot": "text-field", name: name, disabled: disabled, invalid: error || undefined, children: [label ? (_jsxs("div", { className: styles.LabelRow, children: [_jsxs("span", { className: styles.LabelGroup, children: [_jsx(Field.Label, { children: label }), infoText ? (_jsxs(Popover.Root, { children: [_jsx(Popover.Trigger, { openOnHover: true, className: styles.InfoTrigger, "aria-label": infoLabel, children: _jsx(Icon, { size: "sm", children: _jsx(InfoCircle, {}) }) }), _jsx(Popover.Portal, { children: _jsx(Popover.Positioner, { sideOffset: 4, children: _jsx(Popover.Popup, { className: styles.Info, "aria-label": infoLabel, children: infoText }) }) })] })) : null] }), optional ? (_jsx(Field.Optional, { children: optional === true ? "Optional" : optional })) : null] })) : null, _jsxs("div", { className: styles.Box, children: [icon ? (_jsx(Icon, { size: "md", className: styles.LeadingIcon, children: icon })) : null, _jsx(BaseField.Control, { ref: forwardedRef, render: render, ...controlProps }), onClear && !disabled ? (_jsx(Button, { icon: true, label: clearLabel, variant: "ghost", size: "sm", className: styles.ClearButton, onClick: onClear, children: _jsx(Xmark, {}) })) : null, trailing ? _jsx("div", { className: styles.Trailing, children: trailing }) : null] }), helperText && !showErrorMessage ? (_jsx(Field.Description, { children: helperText })) : null, showErrorMessage ? _jsx(Field.Error, { match: true, children: errorMessage }) : _jsx(Field.Error, {})] }));
});
