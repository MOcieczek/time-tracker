"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { withDefaults } from "../../utils/withDefaults.js";
import inputStyles from "../Input/Input.module.css";
import styles from "./Field.module.css";
const FieldRoot = React.forwardRef(function FieldRoot(otherProps, ref) {
    const defaultProps = { className: styles.Field, "data-slot": "field" };
    return _jsx(BaseField.Root, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const FieldLabel = React.forwardRef(function FieldLabel(otherProps, ref) {
    const defaultProps = { className: styles.Label, "data-slot": "field-label" };
    return _jsx(BaseField.Label, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const FieldControl = React.forwardRef(function FieldControl(otherProps, ref) {
    const defaultProps = { className: inputStyles.Input, "data-slot": "input" };
    return _jsx(BaseField.Control, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const FieldDescription = React.forwardRef(function FieldDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "field-description" };
    return _jsx(BaseField.Description, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const FieldError = React.forwardRef(function FieldError(otherProps, ref) {
    const defaultProps = { className: styles.Error, "data-slot": "field-error" };
    return _jsx(BaseField.Error, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const FieldItem = React.forwardRef(function FieldItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "field-item" };
    return _jsx(BaseField.Item, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/** The trailing "Optional" marker in a `Field.Label` row — place it as the label's last child. */
const FieldOptional = React.forwardRef(function FieldOptional(otherProps, ref) {
    const defaultProps = { className: styles.Optional, "data-slot": "field-optional" };
    return _jsx("span", { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/**
 * Groups the label text with an inline info icon so `Field.Optional` can sit on the
 * same row, space-between — wrap `Field.Label`'s text (+ optional icon) in this when
 * you also render `Field.Optional`; skip it for a plain text-only label.
 */
const FieldLabelText = React.forwardRef(function FieldLabelText(otherProps, ref) {
    const defaultProps = { className: styles.LabelText, "data-slot": "field-label-text" };
    return _jsx("span", { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Field = {
    Root: FieldRoot,
    Label: FieldLabel,
    LabelText: FieldLabelText,
    Control: FieldControl,
    Description: FieldDescription,
    Error: FieldError,
    Item: FieldItem,
    Optional: FieldOptional,
};
