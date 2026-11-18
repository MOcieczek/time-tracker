import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Xmark } from "iconoir-react";
import { IconButton } from "./IconButton.js";
export function Variants() {
    return (_jsxs(_Fragment, { children: [_jsx(IconButton, { label: "Close", variant: "default", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", variant: "secondary", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", variant: "outline", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", variant: "ghost", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", variant: "destructive", children: _jsx(Xmark, {}) })] }));
}
export function Sizes() {
    return (_jsxs(_Fragment, { children: [_jsx(IconButton, { label: "Close", size: "sm", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", size: "md", children: _jsx(Xmark, {}) }), _jsx(IconButton, { label: "Close", size: "lg", children: _jsx(Xmark, {}) })] }));
}
export function Disabled() {
    return (_jsx(IconButton, { label: "Close", disabled: true, children: _jsx(Xmark, {}) }));
}
