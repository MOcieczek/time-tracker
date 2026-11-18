import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./VisuallyHidden.module.css";
export const VisuallyHidden = React.forwardRef(function VisuallyHidden({ render, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.VisuallyHidden,
        "data-slot": "visually-hidden",
    };
    return useRender({
        defaultTagName: "span",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
