import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Switch.module.css";
export const Switch = React.forwardRef(function Switch(otherProps, ref) {
    const defaultProps = { className: styles.Switch, "data-slot": "switch" };
    return (_jsx(BaseSwitch.Root, { ref: ref, ...mergeProps(defaultProps, otherProps), children: _jsx(BaseSwitch.Thumb, { className: styles.Thumb, "data-slot": "switch-thumb" }) }));
});
