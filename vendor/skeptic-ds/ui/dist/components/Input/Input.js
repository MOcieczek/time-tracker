"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Input.module.css";
export const Input = React.forwardRef(function Input(otherProps, ref) {
    const defaultProps = {
        className: styles.Input,
        "data-slot": "input",
    };
    return _jsx(BaseInput, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
