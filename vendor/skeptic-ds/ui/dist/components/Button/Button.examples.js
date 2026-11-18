import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { Check, NavArrowDown, Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "./Button.js";
export function WithIcon() {
    return (_jsxs(Button, { children: [_jsx(Icon, { size: "sm", children: _jsx(Check, {}) }), "Button"] }));
}
export function WithDisclosure() {
    return (_jsxs(Button, { children: ["Button", _jsx(Icon, { size: "sm", children: _jsx(NavArrowDown, {}) })] }));
}
export function Variants() {
    return (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "default", children: "Default" }), _jsx(Button, { variant: "secondary", children: "Secondary" }), _jsx(Button, { variant: "outline", children: "Outline" }), _jsx(Button, { variant: "ghost", children: "Ghost" }), _jsx(Button, { variant: "destructive", children: "Destructive" })] }));
}
export function Sizes() {
    return (_jsxs(_Fragment, { children: [_jsx(Button, { size: "sm", children: "Small" }), _jsx(Button, { size: "md", children: "Medium" }), _jsx(Button, { size: "lg", children: "Large" })] }));
}
export function Disabled() {
    return _jsx(Button, { disabled: true, children: "Disabled" });
}
export function IconVariants() {
    return (_jsxs(_Fragment, { children: [_jsx(Button, { icon: true, label: "Close", variant: "default", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", variant: "secondary", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", variant: "outline", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", variant: "ghost", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", variant: "destructive", children: _jsx(Xmark, {}) })] }));
}
export function IconSizes() {
    return (_jsxs(_Fragment, { children: [_jsx(Button, { icon: true, label: "Close", size: "sm", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", size: "md", children: _jsx(Xmark, {}) }), _jsx(Button, { icon: true, label: "Close", size: "lg", children: _jsx(Xmark, {}) })] }));
}
export function IconDisabled() {
    return (_jsx(Button, { icon: true, label: "Close", disabled: true, children: _jsx(Xmark, {}) }));
}
export function Loading() {
    const [loading, setLoading] = React.useState(false);
    const labelId = React.useId();
    return (_jsx(Button, { disabled: loading, focusableWhenDisabled: true, "aria-labelledby": labelId, onClick: () => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1000);
        }, children: _jsx("span", { id: labelId, children: loading ? "Submitting" : "Submit" }) }));
}
