"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Toast.module.css";
function ToastProvider(props) {
    return _jsx(BaseToast.Provider, { ...props });
}
function ToastPortal(props) {
    return _jsx(BaseToast.Portal, { "data-theme": useTheme(), ...props });
}
const ToastViewport = React.forwardRef(function ToastViewport(otherProps, ref) {
    const defaultProps = { className: styles.Viewport, "data-slot": "toast-viewport" };
    return _jsx(BaseToast.Viewport, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToastRoot = React.forwardRef(function ToastRoot({ toast, ...otherProps }, ref) {
    const defaultProps = { className: styles.Root, "data-slot": "toast" };
    return _jsx(BaseToast.Root, { ref: ref, toast: toast, ...withDefaults(defaultProps, otherProps) });
});
const ToastContent = React.forwardRef(function ToastContent(otherProps, ref) {
    const defaultProps = { className: styles.Content, "data-slot": "toast-content" };
    return _jsx(BaseToast.Content, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToastTitle = React.forwardRef(function ToastTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "toast-title" };
    return _jsx(BaseToast.Title, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToastDescription = React.forwardRef(function ToastDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "toast-description" };
    return _jsx(BaseToast.Description, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToastAction = React.forwardRef(function ToastAction(otherProps, ref) {
    const defaultProps = { className: styles.Action, "data-slot": "toast-action" };
    return _jsx(BaseToast.Action, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ToastClose = React.forwardRef(function ToastClose(otherProps, ref) {
    const defaultProps = {
        className: styles.Close,
        "data-slot": "toast-close",
        "aria-label": "Dismiss",
    };
    return _jsx(BaseToast.Close, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Toast = {
    Provider: ToastProvider,
    Portal: ToastPortal,
    Viewport: ToastViewport,
    Root: ToastRoot,
    Content: ToastContent,
    Title: ToastTitle,
    Description: ToastDescription,
    Action: ToastAction,
    Close: ToastClose,
};
export const useToastManager = BaseToast.useToastManager;
export const createToastManager = BaseToast.createToastManager;
