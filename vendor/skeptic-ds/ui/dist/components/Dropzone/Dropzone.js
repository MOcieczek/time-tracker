"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Page, PlusCircleSolid, Trash } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { Progress } from "../Progress/Progress.js";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.js";
import styles from "./Dropzone.module.css";
/** Whether `file` matches an `<input accept>` list — the browser only applies that list in its own picker, not to a drop. */
function isAccepted(file, accept) {
    if (!accept?.trim())
        return true;
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    return accept
        .toLowerCase()
        .split(",")
        .map((rule) => rule.trim())
        .some((rule) => {
        if (rule.startsWith("."))
            return name.endsWith(rule);
        if (rule.endsWith("/*"))
            return type.startsWith(rule.slice(0, -1));
        return rule !== "" && type === rule;
    });
}
/** A standalone `FileList` — unlike an input's own, which empties when the input is reset. */
function toFileList(files) {
    const transfer = new DataTransfer();
    for (const file of files)
        transfer.items.add(file);
    return transfer.files;
}
function defaultRejectedMessage(files) {
    return `Not added: ${files.map((file) => file.name).join(", ")}`;
}
const DropzoneRoot = React.forwardRef(function Dropzone({ render, label, hint = "Drag and drop or browse to choose a file", description, disabled = false, error = false, errorMessage, activeMessage = "Drop files to upload", accept, multiple = true, onFilesSelected, onFilesRejected, getRejectedMessage = defaultRejectedMessage, id, ...otherProps }, forwardedRef) {
    const inputRef = React.useRef(null);
    const [active, setActive] = React.useState(false);
    const [rejected, setRejected] = React.useState([]);
    const generatedId = React.useId();
    const boxId = id ?? generatedId;
    const labelId = `${boxId}-label`;
    const visibleError = error ? errorMessage : undefined;
    function openPicker() {
        if (!disabled)
            inputRef.current?.click();
    }
    function handleFiles(files) {
        const all = Array.from(files ?? []);
        const accepted = all.filter((file) => isAccepted(file, accept));
        const taken = multiple ? accepted : accepted.slice(0, 1);
        const refused = all.filter((file) => !taken.includes(file));
        setRejected(refused);
        if (taken.length > 0)
            onFilesSelected?.(toFileList(taken));
        if (refused.length > 0)
            onFilesRejected?.(refused);
    }
    const content = visibleError ? (_jsx("p", { className: styles.StatusText, children: visibleError })) : active ? (_jsx("p", { className: styles.StatusText, children: activeMessage })) : (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "lg", className: styles.Icon, children: _jsx(PlusCircleSolid, {}) }), _jsxs("div", { className: styles.Copy, children: [_jsx("p", { className: styles.Hint, children: hint }), description ? _jsx("p", { className: styles.Description, children: description }) : null] })] }));
    const defaultProps = {
        className: styles.Box,
        "data-slot": "dropzone",
        "data-active": active ? "" : undefined,
        "data-error": error ? "" : undefined,
        "data-disabled": disabled ? "" : undefined,
        id: boxId,
        role: "button",
        "aria-labelledby": label ? `${labelId} ${boxId}` : undefined,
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
            // Always cancelled, even when disabled — otherwise the browser navigates
            // away to open the dropped file.
            event.preventDefault();
            if (disabled)
                event.dataTransfer.dropEffect = "none";
            else
                setActive(true);
        },
        onDragLeave: (event) => {
            // Also fires when moving onto a child of the target, which isn't leaving it.
            if (!event.currentTarget.contains(event.relatedTarget))
                setActive(false);
        },
        onDrop: (event) => {
            event.preventDefault();
            setActive(false);
            if (disabled)
                return;
            handleFiles(event.dataTransfer.files);
        },
    };
    return (_jsxs("div", { className: styles.Root, "data-slot": "dropzone-root", children: [label ? (_jsx("p", { id: labelId, className: styles.Label, children: label })) : null, useRender({
                defaultTagName: "div",
                render,
                ref: forwardedRef,
                props: mergeProps(defaultProps, otherProps),
            }), _jsx(VisuallyHidden, { render: _jsx("input", { ref: inputRef, type: "file", accept: accept, multiple: multiple, disabled: disabled, tabIndex: -1, "aria-hidden": "true", onChange: (event) => {
                        handleFiles(event.target.files);
                        event.target.value = "";
                    } }) }), _jsx("div", { role: "status", className: styles.Status, children: visibleError ? (_jsx(VisuallyHidden, { children: visibleError })) : rejected.length > 0 ? (_jsx("p", { className: styles.Rejected, children: getRejectedMessage(rejected) })) : null })] }));
});
const DropzoneFileItem = React.forwardRef(function DropzoneFileItem({ render, name, status = "uploaded", progress, errorMessage = "Upload failed", onRemove, removeLabel = `Remove ${name}`, uploadingLabel = `Uploading ${name}`, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.FileItem,
        "data-slot": "dropzone-file-item",
        "data-status": status,
        children: (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "lg", className: styles.Thumb, children: _jsx(Page, {}) }), _jsx("p", { className: styles.Name, children: name }), status === "uploading" ? (_jsx(Progress.Root, { variant: "circular", size: "sm", value: progress ?? 0, "aria-label": uploadingLabel, className: styles.Progress })) : status === "error" ? (_jsx("p", { className: styles.FileError, children: errorMessage })) : null, onRemove && status !== "uploading" ? (_jsx(Button, { icon: true, label: removeLabel, variant: "ghost", size: "sm", onClick: onRemove, children: _jsx(Icon, { size: "sm", children: _jsx(Trash, {}) }) })) : null] })),
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** The drop target itself; `Dropzone.FileItem` lists the files chosen through it. */
export const Dropzone = Object.assign(DropzoneRoot, { FileItem: DropzoneFileItem });
