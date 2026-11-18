import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Textarea.module.css";
export const Textarea = React.forwardRef(function Textarea({ render, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Textarea,
        "data-slot": "textarea",
    };
    return useRender({
        defaultTagName: "textarea",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
