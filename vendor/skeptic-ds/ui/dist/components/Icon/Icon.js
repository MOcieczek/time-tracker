import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Icon.module.css";
export const Icon = React.forwardRef(function Icon({ render, size = "md", label, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Icon,
        "data-slot": "icon",
        "data-size": size,
        ...(label
            ? { role: "img", "aria-label": label }
            : { "aria-hidden": true }),
    };
    return useRender({
        defaultTagName: "span",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
