"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Skeleton.module.css";
/**
 * A grey stand-in for content that is loading. It is hidden from screen
 * readers, so put `aria-busy` on the region and announce loading there.
 */
export const Skeleton = React.forwardRef(function Skeleton({ render, shape = "text", ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Skeleton,
        "data-slot": "skeleton",
        "data-shape": shape,
        "aria-hidden": true,
    };
    return useRender({
        defaultTagName: "span",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
