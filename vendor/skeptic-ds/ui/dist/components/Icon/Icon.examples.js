import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Icon } from "./Icon.js";
function CheckGlyph() {
    return (_jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 2, children: _jsx("path", { d: "m2.5 8.5 4 4 7-9" }) }));
}
export function Sizes() {
    return (_jsxs(_Fragment, { children: [_jsx(Icon, { size: "sm", children: _jsx(CheckGlyph, {}) }), _jsx(Icon, { size: "md", children: _jsx(CheckGlyph, {}) }), _jsx(Icon, { size: "lg", children: _jsx(CheckGlyph, {}) })] }));
}
export function Labeled() {
    return (_jsx(Icon, { label: "Completed", children: _jsx(CheckGlyph, {}) }));
}
export function Decorative() {
    return (_jsxs(_Fragment, { children: [_jsx(Icon, { children: _jsx(CheckGlyph, {}) }), _jsx("span", { children: "Completed" })] }));
}
