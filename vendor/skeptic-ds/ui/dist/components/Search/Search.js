import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Search as SearchIcon } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Search.module.css";
export const Search = React.forwardRef(function Search({ render, label, disabled, className, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.Control,
        "data-slot": "search-input",
        type: "search",
        "aria-label": label,
        disabled,
    };
    return (_jsxs("div", { className: [styles.Box, className].filter(Boolean).join(" "), "data-slot": "search", "data-disabled": disabled ? "" : undefined, children: [_jsx(Icon, { size: "lg", className: styles.Icon, children: _jsx(SearchIcon, {}) }), useRender({
                defaultTagName: "input",
                render,
                ref: [forwardedRef, internalRef],
                props: mergeProps(defaultProps, otherProps),
            })] }));
});
