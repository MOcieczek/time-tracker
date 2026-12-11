"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Select.module.css";
function SelectRoot(props) {
    return _jsx(BaseSelect.Root, { ...props });
}
const SelectTrigger = React.forwardRef(function SelectTrigger(otherProps, ref) {
    const defaultProps = { className: styles.Trigger, "data-slot": "select-trigger" };
    return _jsx(BaseSelect.Trigger, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectValue = React.forwardRef(function SelectValue(otherProps, ref) {
    const defaultProps = { className: styles.Value, "data-slot": "select-value" };
    return _jsx(BaseSelect.Value, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectIcon = React.forwardRef(function SelectIcon(otherProps, ref) {
    const defaultProps = { className: styles.Icon, "data-slot": "select-icon" };
    return _jsx(BaseSelect.Icon, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
function SelectPortal(props) {
    return _jsx(BaseSelect.Portal, { "data-theme": useTheme(), ...props });
}
const SelectPositioner = React.forwardRef(function SelectPositioner(otherProps, ref) {
    const defaultProps = { className: styles.Positioner, "data-slot": "select-positioner" };
    return _jsx(BaseSelect.Positioner, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectPopup = React.forwardRef(function SelectPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "select-popup" };
    return _jsx(BaseSelect.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectList = React.forwardRef(function SelectList(otherProps, ref) {
    const defaultProps = { className: styles.List, "data-slot": "select-list" };
    return _jsx(BaseSelect.List, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectItem = React.forwardRef(function SelectItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "select-item" };
    return _jsx(BaseSelect.Item, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectItemText = React.forwardRef(function SelectItemText(otherProps, ref) {
    const defaultProps = { className: styles.ItemText, "data-slot": "select-item-text" };
    return _jsx(BaseSelect.ItemText, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectItemIndicator = React.forwardRef(function SelectItemIndicator(otherProps, ref) {
    const defaultProps = { className: styles.ItemIndicator, "data-slot": "select-item-indicator" };
    return _jsx(BaseSelect.ItemIndicator, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectGroup = React.forwardRef(function SelectGroup(otherProps, ref) {
    const defaultProps = { className: styles.Group, "data-slot": "select-group" };
    return _jsx(BaseSelect.Group, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const SelectGroupLabel = React.forwardRef(function SelectGroupLabel(otherProps, ref) {
    const defaultProps = { className: styles.GroupLabel, "data-slot": "select-group-label" };
    return _jsx(BaseSelect.GroupLabel, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Select = {
    Root: SelectRoot,
    Trigger: SelectTrigger,
    Value: SelectValue,
    Icon: SelectIcon,
    Portal: SelectPortal,
    Positioner: SelectPositioner,
    Popup: SelectPopup,
    List: SelectList,
    Item: SelectItem,
    ItemText: SelectItemText,
    ItemIndicator: SelectItemIndicator,
    Group: SelectGroup,
    GroupLabel: SelectGroupLabel,
};
