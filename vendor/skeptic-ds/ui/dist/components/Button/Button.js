import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Button.module.css";
export const Button = React.forwardRef(function Button(props, ref) {
    const { icon = false, variant = icon ? "ghost" : "default", size = "md", ...otherProps } = props;
    const { label, ...rest } = otherProps;
    const defaultProps = {
        className: styles.Button,
        "data-slot": "button",
        "data-variant": variant,
        "data-size": size,
        ...(icon ? { "data-icon": "", "aria-label": label } : null),
    };
    return _jsx(BaseButton, { ref: ref, ...mergeProps(defaultProps, rest) });
});
