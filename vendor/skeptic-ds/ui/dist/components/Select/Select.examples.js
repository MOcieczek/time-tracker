import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check, NavArrowDown } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Select } from "./Select.js";
const apples = [
    { label: "Gala", value: "gala" },
    { label: "Fuji", value: "fuji" },
    { label: "Honeycrisp", value: "honeycrisp" },
    { label: "Granny Smith", value: "granny-smith" },
];
export function Standalone() {
    return (_jsxs(Select.Root, { items: apples, children: [_jsxs(Select.Trigger, { "aria-label": "Apple", children: [_jsx(Select.Value, { placeholder: "Select apple" }), _jsx(Select.Icon, { children: _jsx(Icon, { size: "lg", children: _jsx(NavArrowDown, {}) }) })] }), _jsx(Select.Portal, { children: _jsx(Select.Positioner, { sideOffset: 4, children: _jsx(Select.Popup, { children: _jsx(Select.List, { children: apples.map(({ label, value }) => (_jsxs(Select.Item, { value: value, children: [_jsx(Select.ItemText, { children: label }), _jsx(Select.ItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }, value))) }) }) }) })] }));
}
