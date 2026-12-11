"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Switch.module.css";
export const Switch = React.forwardRef(function Switch(otherProps, ref) {
    const defaultProps = { className: styles.Switch, "data-slot": "switch" };
    return (_jsx(BaseSwitch.Root, { ref: ref, ...withDefaults(defaultProps, otherProps), children: _jsx(BaseSwitch.Thumb, { className: styles.Thumb, "data-slot": "switch-thumb" }) }));
});
