import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from "iconoir-react";
import { ToggleGroup } from "./ToggleGroup.js";
import { Toggle } from "../Toggle/Toggle.js";
import { Icon } from "../Icon/Icon.js";
/** `items`' length is the number of buttons — add or remove entries for as many as you need. */
export function TwoItems() {
    return (_jsx(ToggleGroup, { "aria-label": "Options", defaultValue: ["option-1"], items: [
            { value: "option-1", label: "Option 1" },
            { value: "option-2", label: "Option 2" },
        ] }));
}
export function ThreeItems() {
    return (_jsx(ToggleGroup, { "aria-label": "Options", defaultValue: ["option-2"], items: [
            { value: "option-1", label: "Option 1" },
            { value: "option-2", label: "Option 2" },
            { value: "option-3", label: "Option 3" },
        ] }));
}
export function FiveItems() {
    return (_jsx(ToggleGroup, { "aria-label": "Options", defaultValue: ["option-1"], items: [
            { value: "option-1", label: "Option 1" },
            { value: "option-2", label: "Option 2" },
            { value: "option-3", label: "Option 3" },
            { value: "option-4", label: "Option 4" },
            { value: "option-5", label: "Option 5" },
        ] }));
}
export function WithDisabledItem() {
    return (_jsx(ToggleGroup, { "aria-label": "Options", defaultValue: ["option-1"], items: [
            { value: "option-1", label: "Option 1" },
            { value: "option-2", label: "Option 2" },
            { value: "option-3", label: "Option 3", disabled: true },
        ] }));
}
/** Icon-only items, or anything `items` can't express, compose `Toggle` by hand instead. */
export function IconItems() {
    return (_jsxs(ToggleGroup, { "aria-label": "Options", defaultValue: ["option-1"], children: [_jsx(Toggle, { value: "option-1", "aria-label": "Option 1", children: _jsx(Icon, { size: "sm", children: _jsx(AlignLeft, {}) }) }), _jsx(Toggle, { value: "option-2", "aria-label": "Option 2", children: _jsx(Icon, { size: "sm", children: _jsx(AlignCenter, {}) }) }), _jsx(Toggle, { value: "option-3", "aria-label": "Option 3", children: _jsx(Icon, { size: "sm", children: _jsx(AlignRight, {}) }) }), _jsx(Toggle, { value: "option-4", "aria-label": "Option 4", children: _jsx(Icon, { size: "sm", children: _jsx(AlignJustify, {}) }) })] }));
}
