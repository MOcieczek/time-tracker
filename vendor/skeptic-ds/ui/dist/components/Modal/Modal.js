import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Modal.module.css";
function ModalRoot(props) {
    return _jsx(BaseDialog.Root, { ...props });
}
ModalRoot.displayName = "Modal.Root";
const ModalTrigger = React.forwardRef(function ModalTrigger(props, ref) {
    return _jsx(BaseDialog.Trigger, { ref: ref, "data-slot": "modal-trigger", ...props });
});
function ModalPortal(props) {
    return _jsx(BaseDialog.Portal, { ...props });
}
ModalPortal.displayName = "Modal.Portal";
const ModalBackdrop = React.forwardRef(function ModalBackdrop(otherProps, ref) {
    const defaultProps = { className: styles.Backdrop, "data-slot": "modal-backdrop" };
    return _jsx(BaseDialog.Backdrop, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ModalPopup = React.forwardRef(function ModalPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "modal-popup" };
    return _jsx(BaseDialog.Popup, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ModalTitle = React.forwardRef(function ModalTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "modal-title" };
    return _jsx(BaseDialog.Title, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ModalDescription = React.forwardRef(function ModalDescription(otherProps, ref) {
    const defaultProps = { className: styles.Description, "data-slot": "modal-description" };
    return _jsx(BaseDialog.Description, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ModalClose = React.forwardRef(function ModalClose(props, ref) {
    return _jsx(BaseDialog.Close, { ref: ref, "data-slot": "modal-close", ...props });
});
/**
 * Centered dialog for a focused task (share, assign, confirm). Always render
 * `Modal.Backdrop` before `Modal.Popup` inside `Modal.Portal` — the backdrop
 * dims the page and the popup sits above it in the same stacking context.
 * For a panel anchored to a trigger, use `Popover`; for an edge-anchored
 * sliding panel, use `Drawer`.
 */
export const Modal = {
    Root: ModalRoot,
    Trigger: ModalTrigger,
    Portal: ModalPortal,
    Backdrop: ModalBackdrop,
    Popup: ModalPopup,
    Title: ModalTitle,
    Description: ModalDescription,
    Close: ModalClose,
};
