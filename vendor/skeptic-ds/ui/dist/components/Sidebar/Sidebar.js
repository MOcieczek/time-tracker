"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { MoreVert, NavArrowDown } from "iconoir-react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Icon } from "../Icon/Icon.js";
import styles from "./Sidebar.module.css";
/** An app's main navigation, down the side of the screen. As tall as its
 * container: the header and footer stay, and the content scrolls. */
const SidebarRoot = React.forwardRef(function SidebarRoot({ render, ...otherProps }, forwardedRef) {
    return useRender({
        defaultTagName: "aside",
        render,
        ref: forwardedRef,
        props: mergeProps({ className: styles.Root, "data-slot": "sidebar" }, otherProps),
    });
});
/** The top row: what the app or workspace is, and a button to hide the sidebar. */
const SidebarHeader = React.forwardRef(function SidebarHeader({ render, ...otherProps }, forwardedRef) {
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps({ className: styles.Header, "data-slot": "sidebar-header" }, otherProps),
    });
});
/** The links, in one or more `Nav.Root`s. With two, the second sits at the bottom. */
const SidebarContent = React.forwardRef(function SidebarContent({ render, ...otherProps }, forwardedRef) {
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps({ className: styles.Content, "data-slot": "sidebar-content" }, otherProps),
    });
});
/** The bottom row, below a line: the person's account. */
const SidebarFooter = React.forwardRef(function SidebarFooter({ render, ...otherProps }, forwardedRef) {
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps({ className: styles.Footer, "data-slot": "sidebar-footer" }, otherProps),
    });
});
/** A row that opens a `Menu`, to switch workspace or reach an account. Pass it to `Menu.Trigger`'s `render`. */
const SidebarButton = React.forwardRef(function SidebarButton({ render, media, indicator = "chevron", children, ...otherProps }, forwardedRef) {
    return useRender({
        defaultTagName: "button",
        render,
        ref: forwardedRef,
        props: mergeProps({
            type: "button",
            className: styles.Button,
            "data-slot": "sidebar-button",
            "data-indicator": indicator,
            children: (_jsxs(_Fragment, { children: [media, _jsxs("span", { className: styles.ButtonText, children: [_jsx("span", { className: styles.Label, children: children }), _jsx(Icon, { size: indicator === "chevron" ? "sm" : "lg", className: styles.Indicator, children: indicator === "chevron" ? _jsx(NavArrowDown, {}) : _jsx(MoreVert, {}) })] })] })),
        }, otherProps),
    });
});
export const Sidebar = {
    Root: SidebarRoot,
    Header: SidebarHeader,
    Content: SidebarContent,
    Footer: SidebarFooter,
    Button: SidebarButton,
};
