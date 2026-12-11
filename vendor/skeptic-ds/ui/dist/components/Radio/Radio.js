"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Radio.module.css";
export const Radio = React.forwardRef(function Radio(otherProps, ref) {
    const defaultProps = { className: styles.Radio, "data-slot": "radio" };
    return (_jsx(BaseRadio.Root, { ref: ref, ...withDefaults(defaultProps, otherProps), children: _jsx(BaseRadio.Indicator, { className: styles.Indicator, "data-slot": "radio-indicator" }) }));
});
