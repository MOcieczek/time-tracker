"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import styles from "./Notice.module.css";
/** The design's own mark; Iconoir has no filled one in this shape. */
function NoticeMark() {
    return (_jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [_jsx("path", { fill: "currentColor", d: "M4.29761 13.9256C3.23413 12.8621 3.23413 11.1379 4.29761 10.0744L10.0744 4.29761C11.1379 3.23413 12.8621 3.23413 13.9256 4.29761L19.7024 10.0744C20.7659 11.1379 20.7659 12.8621 19.7024 13.9256L13.9256 19.7024C12.8621 20.7659 11.1379 20.7659 10.0744 19.7024L4.29761 13.9256Z" }), _jsx("path", { className: styles.MarkGlyph, d: "M13.0264 14.9744C13.0264 15.2464 12.9183 15.5073 12.726 15.6996C12.5336 15.8919 12.2728 16 12.0007 16C11.7287 16 11.4679 15.8919 11.2755 15.6996C11.0832 15.5073 10.9751 15.2464 10.9751 14.9744C10.9751 14.7023 11.0832 14.4415 11.2755 14.2491C11.4679 14.0568 11.7287 13.9487 12.0007 13.9487C12.2728 13.9487 12.5336 14.0568 12.726 14.2491C12.9183 14.4415 13.0264 14.7023 13.0264 14.9744V14.9744ZM12.0007 8C11.3505 8 10.85 8.57436 10.9402 9.21846L11.4172 12.6205C11.4376 12.7607 11.5078 12.8889 11.6149 12.9816C11.7221 13.0743 11.8591 13.1253 12.0007 13.1253C12.1424 13.1253 12.2794 13.0743 12.3865 12.9816C12.4937 12.8889 12.5639 12.7607 12.5843 12.6205L13.0613 9.21846C13.0824 9.06683 13.0707 8.91244 13.0271 8.76569C12.9835 8.61895 12.9089 8.48326 12.8084 8.36778C12.7079 8.25231 12.5838 8.15972 12.4445 8.09628C12.3052 8.03283 12.1538 8 12.0007 8Z" })] }));
}
/**
 * A message that stays in the page, next to what it's about. When it appears
 * in response to something, pass `role="alert"` for an error or `role="status"`
 * for the rest, so that screen readers announce it.
 */
export const Notice = React.forwardRef(function Notice({ render, variant = "info", title, children, onDismiss, dismissLabel = "Dismiss", ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Root,
        "data-slot": "notice",
        "data-variant": variant,
        children: (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "lg", className: styles.Icon, children: _jsx(NoticeMark, {}) }), _jsxs("div", { className: styles.Content, children: [title ? (_jsx("div", { className: styles.Title, "data-slot": "notice-title", children: title })) : null, children ? _jsx("div", { className: styles.Message, "data-slot": "notice-message", children: children }) : null] }), onDismiss ? (_jsx(Button, { icon: true, label: dismissLabel, variant: "ghost", size: "sm", className: styles.Dismiss, onClick: onDismiss, children: _jsx(Icon, { size: "md", children: _jsx(Xmark, {}) }) })) : null] })),
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
