"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Text.module.css";
export const Text = React.forwardRef(function Text({ render, variant = "body", size = "md", weight = "normal", font = "sans", ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Text,
        "data-slot": "text",
        "data-variant": variant,
        "data-size": size,
        "data-weight": weight,
        "data-font": font,
    };
    return useRender({
        defaultTagName: font === "mono" ? "code" : "span",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
