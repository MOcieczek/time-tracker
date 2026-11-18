import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Text.module.css";
export const Text = React.forwardRef(function Text({ render, variant = "body", size = "md", weight = "normal", ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Text,
        "data-slot": "text",
        "data-variant": variant,
        "data-size": size,
        "data-weight": weight,
    };
    return useRender({
        defaultTagName: "span",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
