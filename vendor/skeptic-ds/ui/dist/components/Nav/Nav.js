"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Icon } from "../Icon/Icon.js";
import styles from "./Nav.module.css";
/**
 * The `<nav>` landmark around a vertical list of page links — a side
 * panel's navigation. Give it an `aria-label` (e.g. "Main") when the page
 * has more than one nav landmark.
 */
const NavRoot = React.forwardRef(function NavRoot({ render, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Root,
        "data-slot": "nav",
    };
    return useRender({
        defaultTagName: "nav",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/**
 * One page link in `Nav.Root` — always full width and left aligned, with an
 * optional leading icon, a label that truncates rather than wraps, and
 * optional `trailing` content (helper text or a `Badge`) at the right edge.
 * Renders an `<a>`; pass your router's link through `render`
 * (e.g. `render={<Link to="/settings" />}`) to keep client-side routing.
 */
const NavItem = React.forwardRef(function NavItem({ render, active = false, icon, trailing, children, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Item,
        "data-slot": "nav-item",
        ...(active ? { "data-active": "", "aria-current": "page" } : {}),
        children: (_jsxs(_Fragment, { children: [icon ? (_jsx(Icon, { size: "lg", className: styles.ItemIcon, "data-slot": "nav-item-icon", children: icon })) : null, _jsx("span", { className: styles.Label, "data-slot": "nav-item-label", children: children }), trailing != null && trailing !== false ? (_jsx("span", { className: styles.Trailing, "data-slot": "nav-item-trailing", children: typeof trailing === "string" || typeof trailing === "number" ? (_jsx("span", { className: styles.TrailingText, children: trailing })) : (trailing) })) : null] })),
    };
    return useRender({
        defaultTagName: "a",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
export const Nav = {
    Root: NavRoot,
    Item: NavItem,
};
