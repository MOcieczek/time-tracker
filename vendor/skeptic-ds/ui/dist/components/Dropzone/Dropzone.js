import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Page, PlusCircleSolid, Trash } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.js";
import styles from "./Dropzone.module.css";
const DropzoneRoot = React.forwardRef(function Dropzone({ render, label, hint = "Drag and drop or browse to choose a file", description, disabled = false, error = false, errorMessage, accept, multiple = true, onFilesSelected, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const inputRef = React.useRef(null);
    const [active, setActive] = React.useState(false);
    function openPicker() {
        if (!disabled)
            inputRef.current?.click();
    }
    function handleFiles(files) {
        if (files && files.length > 0)
            onFilesSelected?.(files);
    }
    const content = error ? (_jsx("p", { className: styles.StatusText, children: errorMessage })) : active ? (_jsx("p", { className: styles.StatusText, children: "Drop files to upload" })) : (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "lg", className: styles.Icon, children: _jsx(PlusCircleSolid, {}) }), _jsxs("div", { className: styles.Copy, children: [_jsx("p", { className: styles.Hint, children: hint }), description ? _jsx("p", { className: styles.Description, children: description }) : null] })] }));
    const defaultProps = {
        className: styles.Box,
        "data-slot": "dropzone",
        "data-active": active ? "" : undefined,
        "data-error": error ? "" : undefined,
        "data-disabled": disabled ? "" : undefined,
        role: "button",
        tabIndex: disabled ? -1 : 0,
        "aria-disabled": disabled || undefined,
        children: content,
        onClick: () => openPicker(),
        onKeyDown: (event) => {
            if (disabled)
                return;
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openPicker();
            }
        },
        onDragOver: (event) => {
            if (disabled)
                return;
            event.preventDefault();
            setActive(true);
        },
        onDragLeave: () => setActive(false),
        onDrop: (event) => {
            event.preventDefault();
            setActive(false);
            if (disabled)
                return;
            handleFiles(event.dataTransfer.files);
        },
    };
    return (_jsxs("div", { className: styles.Root, "data-slot": "dropzone-root", children: [label ? _jsx("p", { className: styles.Label, children: label }) : null, useRender({
                defaultTagName: "div",
                render,
                ref: [forwardedRef, internalRef],
                props: mergeProps(defaultProps, otherProps),
            }), _jsx(VisuallyHidden, { render: _jsx("input", { ref: inputRef, type: "file", accept: accept, multiple: multiple, disabled: disabled, tabIndex: -1, "aria-hidden": "true", onChange: (event) => {
                        handleFiles(event.target.files);
                        event.target.value = "";
                    } }) })] }));
});
const DropzoneFileItem = React.forwardRef(function DropzoneFileItem({ render, name, status = "uploaded", progress, errorMessage, onRemove, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const defaultProps = {
        className: styles.FileItem,
        "data-slot": "dropzone-file-item",
        "data-status": status,
        children: (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "lg", className: styles.Thumb, children: _jsx(Page, {}) }), _jsx("p", { className: styles.Name, children: name }), status === "uploading" ? (_jsxs("p", { className: styles.Progress, children: [progress ?? 0, "%"] })) : status === "error" ? (_jsx("p", { className: styles.FileError, children: errorMessage ?? "Upload failed" })) : null, status !== "uploading" ? (_jsx(Button, { icon: true, label: "Remove", variant: "ghost", size: "sm", onClick: onRemove, children: _jsx(Icon, { size: "sm", children: _jsx(Trash, {}) }) })) : null] })),
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
/** The drop target itself; `Dropzone.FileItem` lists the files chosen through it. */
export const Dropzone = Object.assign(DropzoneRoot, { FileItem: DropzoneFileItem });
