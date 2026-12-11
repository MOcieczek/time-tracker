"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Theme.module.css";
const ThemeContext = React.createContext(undefined);
/** The mode set by the nearest `Theme`, or `undefined` when the page decides. */
export function useTheme() {
    return React.useContext(ThemeContext);
}
/**
 * Sets light or dark for one part of a page. Menus, dialogs and other overlays
 * opened from inside it follow, although they render elsewhere in the document.
 * For a whole page, put `data-theme` on `<html>` instead.
 */
export const Theme = React.forwardRef(function Theme({ mode, render, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Theme,
        "data-slot": "theme",
        "data-theme": mode,
    };
    const element = useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
    return _jsx(ThemeContext.Provider, { value: mode, children: element });
});
