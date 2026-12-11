import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavArrowRight } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Tooltip } from "./Tooltip.js";
export function Default() {
    return (_jsxs(Tooltip.Root, { children: [_jsx(Tooltip.Trigger, { render: _jsx(Button, { variant: "outline" }), children: "Button" }), _jsx(Tooltip.Portal, { children: _jsx(Tooltip.Positioner, { sideOffset: 4, children: _jsx(Tooltip.Popup, { children: "Tooltip" }) }) })] }));
}
function Example({ children }) {
    return (_jsxs(Tooltip.Root, { children: [_jsx(Tooltip.Trigger, { render: _jsx(Button, { variant: "outline" }), children: "Button" }), _jsx(Tooltip.Portal, { children: _jsx(Tooltip.Positioner, { sideOffset: 4, children: _jsx(Tooltip.Popup, { children: children }) }) })] }));
}
export function WithDescription() {
    return (_jsxs(Example, { children: [_jsx(Tooltip.Title, { children: "Tooltip title" }), _jsx(Tooltip.Description, { children: "Tooltip description" })] }));
}
export function WithList() {
    return (_jsxs(Example, { children: [_jsx(Tooltip.Title, { children: "Tooltip title" }), _jsx(Tooltip.Description, { children: "Item 1" }), _jsx(Tooltip.Description, { children: "Item 2" }), _jsx(Tooltip.Description, { children: "Item 3" })] }));
}
export function WithDetail() {
    return (_jsxs(Example, { children: [_jsxs(Tooltip.Title, { children: ["Tooltip title", _jsxs(Tooltip.Detail, { children: ["1", _jsx(Icon, { size: "sm", label: "to", children: _jsx(NavArrowRight, {}) }), "2"] })] }), _jsx(Tooltip.Description, { children: "Tooltip description" })] }));
}
