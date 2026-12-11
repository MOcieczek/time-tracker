import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check, NavArrowDown } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Select } from "./Select.js";
const options = [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
    { label: "Option 3", value: "option-3" },
    { label: "Option 4", value: "option-4" },
];
export function Standalone() {
    return (_jsxs(Select.Root, { items: options, children: [_jsxs(Select.Trigger, { "aria-label": "Label", children: [_jsx(Select.Value, { placeholder: "Select an option" }), _jsx(Select.Icon, { children: _jsx(Icon, { size: "lg", children: _jsx(NavArrowDown, {}) }) })] }), _jsx(Select.Portal, { children: _jsx(Select.Positioner, { sideOffset: 4, children: _jsx(Select.Popup, { children: _jsx(Select.List, { children: options.map(({ label, value }) => (_jsxs(Select.Item, { value: value, children: [_jsx(Select.ItemText, { children: label }), _jsx(Select.ItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }, value))) }) }) }) })] }));
}
