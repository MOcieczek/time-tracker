"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Panel.module.css";
/**
 * A floating surface that stays open for as long as its parent renders it —
 * the same visual weight as `Drawer`'s `floating` variant (radius-xl,
 * shadow-md, no backdrop), but with none of Dialog's machinery: no
 * trigger, no open/close state, no portal, no focus trap, no Escape/outside-
 * click dismissal. For a canvas tool's own inspector/layers/component-picker
 * chrome, or any panel that should persist alongside the content it floats
 * over rather than appear and disappear like an overlay.
 */
export const Panel = React.forwardRef(function Panel({ render, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Panel,
        "data-slot": "panel",
        // A region without a name is noise to a screen reader, so only a named Panel is one.
        role: otherProps["aria-label"] || otherProps["aria-labelledby"] ? "region" : undefined,
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
