"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./CheckboxGroup.module.css";
export const CheckboxGroup = React.forwardRef(function CheckboxGroup(otherProps, ref) {
    const defaultProps = { className: styles.CheckboxGroup, "data-slot": "checkbox-group" };
    return _jsx(BaseCheckboxGroup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
