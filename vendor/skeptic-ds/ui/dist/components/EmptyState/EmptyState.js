"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./EmptyState.module.css";
/** What a list, table or page shows when it has nothing in it. */
export const EmptyState = React.forwardRef(function EmptyState({ render, icon, title, description, actions, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Root,
        "data-slot": "empty-state",
        children: (_jsxs(_Fragment, { children: [icon ? _jsx("div", { className: styles.Icon, children: icon }) : null, _jsx("div", { className: styles.Title, "data-slot": "empty-state-title", children: title }), description ? (_jsx("div", { className: styles.Description, "data-slot": "empty-state-description", children: description })) : null, actions ? _jsx("div", { className: styles.Actions, children: actions }) : null] })),
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
