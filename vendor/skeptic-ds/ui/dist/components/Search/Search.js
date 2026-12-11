"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { Search as SearchIcon } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Search.module.css";
/**
 * A search input with a leading icon. `className` and `style` apply to the
 * visible box, every other prop to the `<input>`.
 */
export const Search = React.forwardRef(function Search({ render, label, className, style, ...otherProps }, forwardedRef) {
    const controlProps = mergeProps({
        className: styles.Control,
        "data-slot": "search-input",
        type: "search",
        "aria-label": label,
    }, otherProps);
    return (_jsxs("div", { className: [styles.Box, className].filter(Boolean).join(" "), style: style, "data-slot": "search", children: [_jsx(Icon, { size: "lg", className: styles.Icon, children: _jsx(SearchIcon, {}) }), _jsx(BaseField.Control, { ref: forwardedRef, render: render, ...controlProps })] }));
});
