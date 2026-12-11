"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Drawer.module.css";
function DrawerRoot(props) {
    return _jsx(BaseDialog.Root, { ...props });
}
DrawerRoot.displayName = "Drawer.Root";
const DrawerTrigger = React.forwardRef(function DrawerTrigger(props, ref) {
    return _jsx(BaseDialog.Trigger, { ref: ref, "data-slot": "drawer-trigger", ...props });
});
function DrawerPortal(props) {
    return _jsx(BaseDialog.Portal, { "data-theme": useTheme(), ...props });
}
DrawerPortal.displayName = "Drawer.Portal";
const DrawerBackdrop = React.forwardRef(function DrawerBackdrop(otherProps, ref) {
    const defaultProps = { className: styles.Backdrop, "data-slot": "drawer-backdrop" };
    return _jsx(BaseDialog.Backdrop, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const DrawerPopup = React.forwardRef(function DrawerPopup({ variant = "edge", ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Popup,
        "data-slot": "drawer-popup",
        "data-variant": variant,
    };
    return _jsx(BaseDialog.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const DrawerTitle = React.forwardRef(function DrawerTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "drawer-title" };
    return _jsx(BaseDialog.Title, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const DrawerDescription = React.forwardRef(function DrawerDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "drawer-description" };
    return _jsx(BaseDialog.Description, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const DrawerClose = React.forwardRef(function DrawerClose(props, ref) {
    return _jsx(BaseDialog.Close, { ref: ref, "data-slot": "drawer-close", ...props });
});
/**
 * A side panel built on Base UI's Dialog (not its Drawer primitive) since
 * neither variant below needs swipe-to-dismiss — see Base UI's dialog.md:
 * "A panel that slides in from the edge of the screen and doesn't need
 * gesture support is a positioned Dialog."
 *
 * Two variants, set via `Drawer.Popup`'s `variant` prop:
 * - `"edge"` (default) — full-height, flush with the right edge, backdrop
 *   behind it, page-blocking. For a multi-section surface (tabs + stacked
 *   settings groups) that would crowd a centered Modal.
 * - `"floating"` — inset from the viewport edges on all 4 sides, no
 *   backdrop, non-blocking (pair with `<Drawer.Root modal={false}>` and
 *   skip `Drawer.Backdrop`). For a supplementary panel — an insights/detail
 *   view — the user can leave open while still working the page behind it.
 *
 * See COMPOSITION.md for the internal layout each variant uses and for
 * choosing Drawer vs Modal vs Popover.
 */
export const Drawer = {
    Root: DrawerRoot,
    Trigger: DrawerTrigger,
    Portal: DrawerPortal,
    Backdrop: DrawerBackdrop,
    Popup: DrawerPopup,
    Title: DrawerTitle,
    Description: DrawerDescription,
    Close: DrawerClose,
};
