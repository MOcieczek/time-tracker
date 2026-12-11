"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { withDefaults } from "../../utils/withDefaults.js";
import { splitButtonProps, } from "../Button/buttonProps.js";
import styles from "./Toolbar.module.css";
const ToolbarRoot = React.forwardRef(function Toolbar(otherProps, ref) {
    const defaultProps = { className: styles.Toolbar, "data-slot": "toolbar" };
    return _jsx(BaseToolbar.Root, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToolbarButton = React.forwardRef(function ToolbarButton({ variant = "ghost", size = "sm", ...otherProps }, ref) {
    const [appearance, rest] = splitButtonProps({ variant, size, ...otherProps });
    return _jsx(BaseToolbar.Button, { ref: ref, ...withDefaults(appearance, rest) });
});
/**
 * A floating pill of buttons. The whole toolbar is one tab stop and the arrow
 * keys move between its `Toolbar.Button`s — a plain `Button` inside would stay
 * outside that. Split groups with a vertical `Separator`. Where the toolbar
 * sits is up to the consumer, as with `Panel`.
 */
export const Toolbar = Object.assign(ToolbarRoot, { Button: ToolbarButton });
