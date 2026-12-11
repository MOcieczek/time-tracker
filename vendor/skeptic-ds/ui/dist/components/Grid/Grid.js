"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Grid.module.css";
/** Equal columns that reflow on their own: four across on a desktop, one on a phone. */
export const Grid = React.forwardRef(function Grid({ render, minColumnWidth = "240px", gap = "6", ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Grid,
        "data-slot": "grid",
        "data-gap": gap,
        style: { "--grid-min": minColumnWidth },
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
