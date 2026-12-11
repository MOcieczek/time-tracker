"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { withDefaults } from "../../utils/withDefaults.js";
import { Toggle } from "../Toggle/Toggle.js";
import styles from "./ToggleGroup.module.css";
/**
 * A row of `Toggle` buttons of which one can be on at a time (COMPOSITION.md) — never a single button. Pass `items` for the
 * common case (its length is the number of buttons); pass `children`
 * directly to compose `Toggle`s by hand instead.
 */
export const ToggleGroup = React.forwardRef(function ToggleGroup({ items, children, ...otherProps }, ref) {
    const count = items ? items.length : React.Children.toArray(children).length;
    React.useEffect(() => {
        if (process.env.NODE_ENV !== "production" && count < 2) {
            console.warn(`ToggleGroup: rendered with ${count} button(s) — a toggle is always a group of at least 2; a single button isn't a real choice.`);
        }
    }, [count]);
    const defaultProps = {
        className: styles.Root,
        "data-slot": "toggle-group",
    };
    return (_jsx(BaseToggleGroup, { ref: ref, ...withDefaults(defaultProps, otherProps), multiple: false, children: items
            ? items.map(({ value, label, disabled, ...itemProps }) => (_jsx(Toggle, { value: value, disabled: disabled, ...itemProps, children: label }, value)))
            : children }));
});
