"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Popover.module.css";
function PopoverRoot(props) {
    return _jsx(BasePopover.Root, { ...props });
}
PopoverRoot.displayName = "Popover.Root";
const PopoverTrigger = React.forwardRef(function PopoverTrigger(props, ref) {
    return _jsx(BasePopover.Trigger, { ref: ref, "data-slot": "popover-trigger", ...props });
});
function PopoverPortal(props) {
    return _jsx(BasePopover.Portal, { "data-theme": useTheme(), ...props });
}
PopoverPortal.displayName = "Popover.Portal";
const PopoverPositioner = React.forwardRef(function PopoverPositioner(otherProps, ref) {
    const defaultProps = { className: styles.Positioner, "data-slot": "popover-positioner" };
    return _jsx(BasePopover.Positioner, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const PopoverPopup = React.forwardRef(function PopoverPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "popover-popup" };
    return _jsx(BasePopover.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const PopoverTitle = React.forwardRef(function PopoverTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "popover-title" };
    return _jsx(BasePopover.Title, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const PopoverDescription = React.forwardRef(function PopoverDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "popover-description" };
    return _jsx(BasePopover.Description, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const PopoverClose = React.forwardRef(function PopoverClose(props, ref) {
    return _jsx(BasePopover.Close, { ref: ref, "data-slot": "popover-close", ...props });
});
/**
 * Lightweight panel anchored to its trigger — pickers, mention/assignee
 * lists, color pickers. No backdrop: it dismisses on outside click/Escape
 * like a menu. For a surface that should block the page, use `Modal`.
 */
export const Popover = {
    Root: PopoverRoot,
    Trigger: PopoverTrigger,
    Portal: PopoverPortal,
    Positioner: PopoverPositioner,
    Popup: PopoverPopup,
    Title: PopoverTitle,
    Description: PopoverDescription,
    Close: PopoverClose,
};
