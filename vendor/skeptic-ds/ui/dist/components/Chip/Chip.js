"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Chip.module.css";
export const Chip = React.forwardRef(function Chip({ render, leadingIcon, color, trailingIcon, selected, onClick, onRemove, removeLabel = "Remove", children, ...otherProps }, forwardedRef) {
    const content = (_jsxs(_Fragment, { children: [color ? (_jsx("span", { className: styles.Dot, "data-slot": "chip-dot", "data-color": color })) : leadingIcon ? (_jsx(Icon, { size: "sm", className: styles.Icon, children: leadingIcon })) : null, _jsx("span", { className: styles.Label, children: children }), trailingIcon && !onRemove ? (_jsx(Icon, { size: "sm", className: styles.Icon, children: trailingIcon })) : null] }));
    const buttonProps = { type: "button", "aria-pressed": selected, onClick };
    // A button can't hold the remove button, so with both, the content is the button.
    const isButton = onClick !== undefined && !onRemove && render === undefined;
    return useRender({
        defaultTagName: "span",
        render: isButton ? _jsx("button", { ...buttonProps }) : render,
        ref: forwardedRef,
        props: mergeProps({
            className: styles.Chip,
            "data-slot": "chip",
            "data-selected": selected || undefined,
            onClick: render !== undefined ? onClick : undefined,
        }, {
            ...otherProps,
            children: (_jsxs(_Fragment, { children: [onClick && onRemove && render === undefined ? (_jsx("button", { ...buttonProps, className: styles.Action, children: content })) : (content), onRemove ? (_jsx("button", { type: "button", className: styles.Remove, "aria-label": removeLabel, onClick: (event) => {
                            event.stopPropagation();
                            onRemove();
                        }, children: _jsx(Icon, { size: "sm", children: _jsx(Xmark, {}) }) })) : null] })),
        }),
    });
});
