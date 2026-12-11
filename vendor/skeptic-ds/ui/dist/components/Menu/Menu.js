"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { withDefaults } from "../../utils/withDefaults.js";
import { Check } from "iconoir-react";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Menu.module.css";
function MenuRoot(props) {
    return _jsx(BaseMenu.Root, { ...props });
}
MenuRoot.displayName = "Menu.Root";
const MenuTrigger = React.forwardRef(function MenuTrigger(props, ref) {
    return _jsx(BaseMenu.Trigger, { ref: ref, "data-slot": "menu-trigger", ...props });
});
function MenuPortal(props) {
    return _jsx(BaseMenu.Portal, { "data-theme": useTheme(), ...props });
}
MenuPortal.displayName = "Menu.Portal";
const MenuPositioner = React.forwardRef(function MenuPositioner(otherProps, ref) {
    const defaultProps = { className: styles.Positioner, "data-slot": "menu-positioner" };
    return _jsx(BaseMenu.Positioner, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuPopup = React.forwardRef(function MenuPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "menu-popup" };
    return _jsx(BaseMenu.Popup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuItem = React.forwardRef(function MenuItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "menu-item" };
    return _jsx(BaseMenu.Item, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuSeparator = React.forwardRef(function MenuSeparator(otherProps, ref) {
    const defaultProps = { className: styles.Separator, "data-slot": "menu-separator" };
    return _jsx(BaseMenu.Separator, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuRadioGroup = React.forwardRef(function MenuRadioGroup(otherProps, ref) {
    const defaultProps = { className: styles.RadioGroup, "data-slot": "menu-radio-group" };
    return _jsx(BaseMenu.RadioGroup, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuRadioItem = React.forwardRef(function MenuRadioItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "menu-radio-item" };
    return _jsx(BaseMenu.RadioItem, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const MenuRadioItemIndicator = React.forwardRef(function MenuRadioItemIndicator(otherProps, ref) {
    const defaultProps = { className: styles.RadioItemIndicator, "data-slot": "menu-radio-item-indicator" };
    return _jsx(BaseMenu.RadioItemIndicator, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/**
 * One option in a multi-select menu — toggles on and off on its own, and
 * keeps the menu open by default so several can be ticked in a row. Put a
 * `Menu.CheckboxItemIndicator` first, before the label.
 */
const MenuCheckboxItem = React.forwardRef(function MenuCheckboxItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "menu-checkbox-item" };
    return _jsx(BaseMenu.CheckboxItem, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/**
 * A small checkbox at the start of a `Menu.CheckboxItem`: an empty box when
 * unticked, filled with a check when ticked. Always rendered, so every
 * option's label lines up. Pass children to replace the default check glyph.
 */
const MenuCheckboxItemIndicator = React.forwardRef(function MenuCheckboxItemIndicator({ children, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.CheckboxItemIndicator,
        "data-slot": "menu-checkbox-item-indicator",
        keepMounted: true,
        "aria-hidden": true,
    };
    return (_jsx(BaseMenu.CheckboxItemIndicator, { ref: ref, ...withDefaults(defaultProps, otherProps), children: children ?? _jsx(Check, { className: styles.CheckboxItemIcon, strokeWidth: 2.5 }) }));
});
/**
 * A small dropdown of actions, a single-select list (e.g. an account/
 * workspace switcher, `RadioGroup` + `RadioItem`) or a multi-select list
 * (`CheckboxItem`), anchored to its trigger — COMPOSITION.md §2. For a
 * standalone form control that picks one value from a list, use `Select`
 * instead; `Menu` is for a trigger-opened list of actions or a switcher.
 */
export const Menu = {
    Root: MenuRoot,
    Trigger: MenuTrigger,
    Portal: MenuPortal,
    Positioner: MenuPositioner,
    Popup: MenuPopup,
    Item: MenuItem,
    Separator: MenuSeparator,
    RadioGroup: MenuRadioGroup,
    RadioItem: MenuRadioItem,
    RadioItemIndicator: MenuRadioItemIndicator,
    CheckboxItem: MenuCheckboxItem,
    CheckboxItemIndicator: MenuCheckboxItemIndicator,
};
