"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Text } from "../Text/Text.js";
import styles from "./ListItem.module.css";
const ListItemRoot = React.forwardRef(function ListItemRoot({ render, bleed = false, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Root,
        "data-slot": "list-item",
        "data-bleed": bleed || undefined,
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
const ListItemContent = React.forwardRef(function ListItemContent({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Content, "data-slot": "list-item-content" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** The row's name/title — always one line, truncated with an ellipsis rather
 * than wrapped (COMPOSITION.md §14: "A name/title in a list row must
 * truncate, never wrap"). */
const ListItemTitle = React.forwardRef(function ListItemTitle({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Title, "data-slot": "list-item-title" };
    return useRender({
        defaultTagName: "span",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** A muted second line under the title — plain text, or an `Icon` + muted
 * `Text` pair for a status subtitle like "Active" (COMPOSITION.md §6: "color
 * lives on the icon, never the text"). */
const ListItemSubtitle = React.forwardRef(function ListItemSubtitle({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Subtitle, "data-slot": "list-item-subtitle" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** Multiple small, equally-weighted facts — a client name, a timestamp, a
 * count — joined by a muted middle dot, e.g. "Acme Corp · 2 hours ago"
 * (COMPOSITION.md §6). Give
 * each fact as its own child — a `Text` (size="md", variant="muted") is the
 * usual choice, but any node works — the dot is inserted between them
 * automatically. Adjacent plain strings collapse into a single JSX child, so
 * each fact needs its own element, not bare sibling text. */
const ListItemDetails = React.forwardRef(function ListItemDetails({ render, children, ...otherProps }, forwardedRef) {
    const parts = React.Children.toArray(children);
    const defaultProps = { className: styles.Details, "data-slot": "list-item-details" };
    return useRender({
        defaultTagName: "span",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, {
            children: parts.map((part, index) => (_jsxs(React.Fragment, { children: [index > 0 && (_jsx(Text, { size: "md", variant: "muted", "aria-hidden": "true", children: "\u00B7" })), part] }, index))),
        }, otherProps),
    });
});
/** Persistent trailing content that isn't a hover-only action — a thumbnail
 * or two, a Badge, a count, a plain Button — visible at rest, not just on
 * hover/focus (unlike `ListItem.Actions` below). A sibling of
 * `ListItem.Content`, after it; put it before `ListItem.Actions` when a row
 * has both, so the hover-reveal actions stay the rightmost thing. */
const ListItemTrailing = React.forwardRef(function ListItemTrailing({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Trailing, "data-slot": "list-item-trailing" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** Trailing actions (buttons, an overflow menu trigger) — flush together
 * with no gap (each ghost `Button` already has its own padding), hidden
 * until the row is hovered or an action inside it has focus. */
const ListItemActions = React.forwardRef(function ListItemActions({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Actions, "data-slot": "list-item-actions" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
export const ListItem = {
    Root: ListItemRoot,
    Content: ListItemContent,
    Title: ListItemTitle,
    Subtitle: ListItemSubtitle,
    Details: ListItemDetails,
    Trailing: ListItemTrailing,
    Actions: ListItemActions,
};
