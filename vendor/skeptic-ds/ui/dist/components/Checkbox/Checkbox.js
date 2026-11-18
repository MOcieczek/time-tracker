import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Checkbox.module.css";
function CheckIcon(props) {
    return (_jsx("svg", { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...props, children: _jsx("path", { d: "M6.5 10.27 9.19 13.5c0 0 2.15-4.85 4.31-7" }) }));
}
function DashIcon(props) {
    return (_jsx("svg", { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", "aria-hidden": "true", ...props, children: _jsx("path", { d: "M6 10h8" }) }));
}
export const Checkbox = React.forwardRef(function Checkbox({ shape = "square", ...otherProps }, ref) {
    const defaultProps = { className: styles.Checkbox, "data-slot": "checkbox", "data-shape": shape };
    return (_jsx(BaseCheckbox.Root, { ref: ref, ...mergeProps(defaultProps, otherProps), children: _jsx(BaseCheckbox.Indicator, { className: styles.Indicator, "data-slot": "checkbox-indicator", children: otherProps.indeterminate ? _jsx(DashIcon, { className: styles.Icon }) : _jsx(CheckIcon, { className: styles.Icon }) }) }));
});
