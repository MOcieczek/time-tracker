import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Chip.module.css";
export const Chip = React.forwardRef(function Chip({ render, leadingIcon, trailingIcon, selected = false, onRemove, removeLabel = "Remove", children, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Chip,
        "data-slot": "chip",
        "data-selected": selected || undefined,
    };
    return useRender({
        defaultTagName: "span",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, {
            ...otherProps,
            children: (_jsxs(_Fragment, { children: [leadingIcon ? (_jsx(Icon, { size: "sm", className: styles.Icon, children: leadingIcon })) : null, _jsx("span", { className: styles.Label, children: children }), onRemove ? (_jsx("button", { type: "button", className: styles.Remove, "aria-label": removeLabel, onClick: (event) => {
                            event.stopPropagation();
                            onRemove();
                        }, children: _jsx(Icon, { size: "sm", children: _jsx(Xmark, {}) }) })) : trailingIcon ? (_jsx(Icon, { size: "sm", className: styles.Icon, children: trailingIcon })) : null] })),
        }),
    });
});
