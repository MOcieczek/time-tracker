import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Button } from "../Button/Button.js";
import styles from "./IconButton.module.css";
export const IconButton = React.forwardRef(function IconButton({ variant = "ghost", size = "md", label, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.IconButton,
        "data-slot": "icon-button",
        "aria-label": label,
    };
    return (_jsx(Button, { ref: ref, variant: variant, size: size, ...mergeProps(defaultProps, otherProps) }));
});
