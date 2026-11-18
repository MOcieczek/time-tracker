import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Toast.module.css";
function ToastProvider(props) {
    return _jsx(BaseToast.Provider, { ...props });
}
function ToastPortal(props) {
    return _jsx(BaseToast.Portal, { ...props });
}
const ToastViewport = React.forwardRef(function ToastViewport(otherProps, ref) {
    const defaultProps = { className: styles.Viewport, "data-slot": "toast-viewport" };
    return _jsx(BaseToast.Viewport, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ToastRoot = React.forwardRef(function ToastRoot({ toast, ...otherProps }, ref) {
    const defaultProps = { className: styles.Root, "data-slot": "toast" };
    return _jsx(BaseToast.Root, { ref: ref, toast: toast, ...mergeProps(defaultProps, otherProps) });
});
const ToastContent = React.forwardRef(function ToastContent(otherProps, ref) {
    const defaultProps = { className: styles.Content, "data-slot": "toast-content" };
    return _jsx(BaseToast.Content, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ToastTitle = React.forwardRef(function ToastTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "toast-title" };
    return _jsx(BaseToast.Title, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ToastDescription = React.forwardRef(function ToastDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "toast-description" };
    return _jsx(BaseToast.Description, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ToastAction = React.forwardRef(function ToastAction(otherProps, ref) {
    const defaultProps = { className: styles.Action, "data-slot": "toast-action" };
    return _jsx(BaseToast.Action, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ToastClose = React.forwardRef(function ToastClose(otherProps, ref) {
    const defaultProps = {
        className: styles.Close,
        "data-slot": "toast-close",
        "aria-label": "Dismiss",
    };
    return _jsx(BaseToast.Close, { ref: ref, ...mergeProps(defaultProps, otherProps) });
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
