"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./RadioGroup.module.css";
export const RadioGroup = React.forwardRef(function RadioGroup(otherProps, ref) {
    const defaultProps = { className: styles.RadioGroup, "data-slot": "radio-group" };
    return _jsx(BaseRadioGroup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
