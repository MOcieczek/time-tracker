"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Form as BaseForm } from "@base-ui/react/form";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Form.module.css";
export const Form = React.forwardRef(function Form(otherProps, ref) {
    const defaultProps = { className: styles.Form, "data-slot": "form" };
    return _jsx(BaseForm, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
