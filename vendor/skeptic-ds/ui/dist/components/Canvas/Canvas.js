"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Canvas.module.css";
/**
 * The white surface a page's content sits on (COMPOSITION.md §1) — inset
 * from the page's own `--sk-color-bg-subtle` background. Only a free corner
 * (a visible gap before the real edge) is rounded; a corner flush against
 * the real edge is square. Exactly two states: by default (`attach="bottom"`)
 * it sits flush under a `TopBar` at the top (rounded — the TopBar, not the
 * canvas, occupies the real top edge) and flush at the bottom too (square —
 * nothing below it but the real screen edge), so only the top corners are
 * ever rounded. `attach="none"` insets every edge instead for a floating
 * card in the middle of the page, all four corners rounded. Scrolls its own
 * content, in a column whose width `width` sets.
 */
export const Canvas = React.forwardRef(function Canvas({ render, align = "center", attach = "bottom", width = "default", children, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Root,
        "data-slot": "canvas",
        "data-align": align,
        "data-attach": attach,
        "data-width": width,
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, {
            children: (_jsx("div", { className: styles.Scroll, "data-slot": "canvas-scroll", children: _jsx("div", { className: styles.Content, "data-slot": "canvas-content", children: children }) })),
        }, otherProps),
    });
});
