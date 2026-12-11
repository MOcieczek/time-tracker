"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Icon } from "../Icon/Icon.js";
import styles from "./Badge.module.css";
export const Badge = React.forwardRef(function Badge({ render, variant = "default", color = "gray", icon, children, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Badge,
        "data-slot": "badge",
        "data-variant": variant,
        "data-color": color,
    };
    return useRender({
        defaultTagName: variant === "code" || variant === "code-outline" ? "code" : "span",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, {
            ...otherProps,
            children: (_jsxs(_Fragment, { children: [variant === "dot" ? (_jsx("span", { className: styles.Dot, "data-slot": "badge-dot", "data-color": color })) : null, icon ? _jsx(Icon, { size: "sm", children: icon }) : null, _jsx("span", { className: styles.Label, children: children })] })),
        }),
    });
});
