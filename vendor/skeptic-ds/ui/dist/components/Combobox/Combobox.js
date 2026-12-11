"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Check, NavArrowDown, Xmark } from "iconoir-react";
import { withDefaults } from "../../utils/withDefaults.js";
import { Icon } from "../Icon/Icon.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Combobox.module.css";
function ComboboxRoot(props) {
    return _jsx(BaseCombobox.Root, { ...props });
}
ComboboxRoot.displayName = "Combobox.Root";
/**
 * The text input in its box, with the clear and open buttons. `className` and
 * `style` apply to the box, every other prop to the `<input>`.
 */
const ComboboxInput = React.forwardRef(function ComboboxInput({ clearLabel = "Clear", openLabel = "Show options", className, style, ...otherProps }, ref) {
    return (_jsxs(BaseCombobox.InputGroup, { ...withDefaults({ className: styles.Box, "data-slot": "combobox" }, { className, style }), children: [_jsx(BaseCombobox.Input, { ref: ref, className: styles.Control, "data-slot": "combobox-input", ...otherProps }), _jsx(BaseCombobox.Clear, { className: styles.Action, "data-slot": "combobox-clear", "aria-label": clearLabel, children: _jsx(Icon, { size: "sm", children: _jsx(Xmark, {}) }) }), _jsx(BaseCombobox.Trigger, { className: styles.Action, "data-slot": "combobox-trigger", "aria-label": openLabel, children: _jsx(Icon, { size: "lg", children: _jsx(NavArrowDown, {}) }) })] }));
});
function ComboboxPortal(props) {
    return _jsx(BaseCombobox.Portal, { "data-theme": useTheme(), ...props });
}
ComboboxPortal.displayName = "Combobox.Portal";
const ComboboxPositioner = React.forwardRef(function ComboboxPositioner(otherProps, ref) {
    const defaultProps = { className: styles.Positioner, "data-slot": "combobox-positioner" };
    return _jsx(BaseCombobox.Positioner, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ComboboxPopup = React.forwardRef(function ComboboxPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "combobox-popup" };
    return _jsx(BaseCombobox.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/** One line shown, and announced, when nothing matches. */
const ComboboxEmpty = React.forwardRef(function ComboboxEmpty({ children, ...otherProps }, ref) {
    const defaultProps = { className: undefined, "data-slot": "combobox-empty" };
    return (_jsx(BaseCombobox.Empty, { ref: ref, ...withDefaults(defaultProps, otherProps), children: _jsx("div", { className: styles.EmptyText, children: children }) }));
});
const ComboboxList = React.forwardRef(function ComboboxList(otherProps, ref) {
    const defaultProps = { className: styles.List, "data-slot": "combobox-list" };
    return _jsx(BaseCombobox.List, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/** An option. The chosen one gets a tick. */
const ComboboxItem = React.forwardRef(function ComboboxItem({ children, ...otherProps }, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "combobox-item" };
    return (_jsxs(BaseCombobox.Item, { ref: ref, ...withDefaults(defaultProps, otherProps), children: [_jsx("span", { className: styles.ItemText, children: children }), _jsx(BaseCombobox.ItemIndicator, { className: styles.ItemIndicator, children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }));
});
const ComboboxGroup = React.forwardRef(function ComboboxGroup(otherProps, ref) {
    const defaultProps = { className: styles.Group, "data-slot": "combobox-group" };
    return _jsx(BaseCombobox.Group, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ComboboxGroupLabel = React.forwardRef(function ComboboxGroupLabel(otherProps, ref) {
    const defaultProps = { className: styles.GroupLabel, "data-slot": "combobox-group-label" };
    return _jsx(BaseCombobox.GroupLabel, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/**
 * A select people can type in to filter. For a short list that everyone can
 * scan, use `Select`. Picks one value; there is no multiple choice yet.
 */
export const Combobox = {
    Root: ComboboxRoot,
    Input: ComboboxInput,
    Portal: ComboboxPortal,
    Positioner: ComboboxPositioner,
    Popup: ComboboxPopup,
    Empty: ComboboxEmpty,
    List: ComboboxList,
    Item: ComboboxItem,
    Group: ComboboxGroup,
    GroupLabel: ComboboxGroupLabel,
    /** Renders a group's filtered items. */
    Collection: BaseCombobox.Collection,
};
