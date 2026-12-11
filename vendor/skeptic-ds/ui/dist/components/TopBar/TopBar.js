"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./TopBar.module.css";
/** The left cluster — sized to its own content, never stretched. Typically
 * a Thumbnail.Root (logo/brand mark) plus a name/subtitle column
 * (COMPOSITION.md §4), or a button that opens a Menu to switch between
 * e.g. workspaces (see the WithSwitch example). */
const TopBarLeading = React.forwardRef(function TopBarLeading({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Leading, "data-slot": "top-bar-leading" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** The flexible middle slot — centered on the bar's own full width (not the
 * space left between `.Leading`/`.Trailing`, which skews off-center when
 * those two differ in width) and capped to the same
 * `--sk-layout-content-max-width` `Canvas`'s content column uses, so
 * whatever sits here lines up with the page content below it. COMPOSITION.md
 * §4 documents `Tabs` and `Search` as valid occupants depending on the screen; this slot doesn't
 * lock to either, so any other content works too. */
const TopBarCenter = React.forwardRef(function TopBarCenter({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Center, "data-slot": "top-bar-center" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** The right cluster — sized to its own content, never stretched. Either
 * secondary Buttons + a divider + a primary Button, or a single
 * Avatar.Root profile avatar (COMPOSITION.md §4). */
const TopBarTrailing = React.forwardRef(function TopBarTrailing({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Trailing, "data-slot": "top-bar-trailing" };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/**
 * The app's top bar (COMPOSITION.md §4's "Header" organism) — a
 * 64px-tall row of three clusters: `TopBar.Leading`, the flexible
 * `TopBar.Center`, and `TopBar.Trailing`. Renders a `<header>` by default.
 * Below 768px the center moves to its own row.
 */
const TopBarRoot = React.forwardRef(function TopBarRoot({ render, ...otherProps }, forwardedRef) {
    const defaultProps = { className: styles.Root, "data-slot": "top-bar" };
    return useRender({
        defaultTagName: "header",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
export const TopBar = {
    Root: TopBarRoot,
    Leading: TopBarLeading,
    Center: TopBarCenter,
    Trailing: TopBarTrailing,
};
