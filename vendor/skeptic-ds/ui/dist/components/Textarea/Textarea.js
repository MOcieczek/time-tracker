"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Textarea.module.css";
export const Textarea = React.forwardRef(function Textarea({ render = _jsx("textarea", {}), ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Textarea,
        "data-slot": "textarea",
    };
    // Field.Control is what connects an input to the Field around it (label,
    // description, validation). It's typed for <input>, hence the casts.
    const controlProps = mergeProps(defaultProps, otherProps);
    return (_jsx(BaseField.Control, { ref: forwardedRef, render: render, ...controlProps }));
});
