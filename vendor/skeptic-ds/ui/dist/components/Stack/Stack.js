import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Stack.module.css";
export const Stack = React.forwardRef(function Stack({ render, direction = "column", gap = "4", align, justify, wrap = false, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Stack,
        "data-slot": "stack",
        "data-direction": direction,
        "data-gap": gap,
        "data-align": align,
        "data-justify": justify,
        "data-wrap": wrap ? "" : undefined,
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
