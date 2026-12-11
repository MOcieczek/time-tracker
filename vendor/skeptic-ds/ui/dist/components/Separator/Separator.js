"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Separator.module.css";
export const Separator = React.forwardRef(function Separator(otherProps, ref) {
    const defaultProps = { className: styles.Separator, "data-slot": "separator" };
    return _jsx(BaseSeparator, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
