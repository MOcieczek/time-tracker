"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import modalStyles from "../Modal/Modal.module.css";
function AlertDialogRoot(props) {
    return _jsx(BaseAlertDialog.Root, { ...props });
}
AlertDialogRoot.displayName = "AlertDialog.Root";
const AlertDialogTrigger = React.forwardRef(function AlertDialogTrigger(props, ref) {
    return _jsx(BaseAlertDialog.Trigger, { ref: ref, "data-slot": "alert-dialog-trigger", ...props });
});
function AlertDialogPortal(props) {
    return _jsx(BaseAlertDialog.Portal, { "data-theme": useTheme(), ...props });
}
AlertDialogPortal.displayName = "AlertDialog.Portal";
const AlertDialogBackdrop = React.forwardRef(function AlertDialogBackdrop(otherProps, ref) {
    const defaultProps = { className: modalStyles.Backdrop, "data-slot": "alert-dialog-backdrop" };
    return _jsx(BaseAlertDialog.Backdrop, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AlertDialogPopup = React.forwardRef(function AlertDialogPopup(otherProps, ref) {
    const defaultProps = { className: modalStyles.Popup, "data-slot": "alert-dialog-popup" };
    return _jsx(BaseAlertDialog.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AlertDialogTitle = React.forwardRef(function AlertDialogTitle(otherProps, ref) {
    const defaultProps = { className: modalStyles.Title, "data-slot": "alert-dialog-title" };
    return _jsx(BaseAlertDialog.Title, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AlertDialogDescription = React.forwardRef(function AlertDialogDescription(otherProps, ref) {
    const defaultProps = { className: modalStyles.Description, "data-slot": "alert-dialog-description" };
    return _jsx(BaseAlertDialog.Description, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AlertDialogClose = React.forwardRef(function AlertDialogClose(props, ref) {
    return _jsx(BaseAlertDialog.Close, { ref: ref, "data-slot": "alert-dialog-close", ...props });
});
/**
 * Asks for a decision before something that's hard to undo. Looks like `Modal`,
 * but clicking outside doesn't close it and screen readers announce it as an
 * alert. Point `AlertDialog.Popup`'s `initialFocus` at the safe choice.
 */
export const AlertDialog = {
    Root: AlertDialogRoot,
    Trigger: AlertDialogTrigger,
    Portal: AlertDialogPortal,
    Backdrop: AlertDialogBackdrop,
    Popup: AlertDialogPopup,
    Title: AlertDialogTitle,
    Description: AlertDialogDescription,
    Close: AlertDialogClose,
};
