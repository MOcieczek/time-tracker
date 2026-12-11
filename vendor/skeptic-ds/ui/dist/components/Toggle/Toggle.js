"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Toggle.module.css";
/**
 * A single pressed/unpressed button. Always used as an item inside a
 * `ToggleGroup` — a toggle is never offered on its own, it's always one of
 * at least two mutually-relevant choices. Reach for `ToggleGroup`'s `items`
 * prop first; compose `Toggle` by hand only for a child `ToggleGroup.items`
 * can't express (e.g. a rich, non-text item).
 */
export const Toggle = React.forwardRef(function Toggle(props, ref) {
    const defaultProps = {
        className: styles.Toggle,
        "data-slot": "toggle",
    };
    return _jsx(BaseToggle, { ref: ref, ...withDefaults(defaultProps, props) });
});
