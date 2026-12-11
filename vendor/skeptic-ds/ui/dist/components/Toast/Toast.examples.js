import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Toast, useToastManager } from "./Toast.js";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
function InfoGlyph(props) {
    return (_jsx("svg", { viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", ...props, children: _jsx("path", { d: "M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm.9 10.5h-1.8V7h1.8ZM8 5.75a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" }) }));
}
function CloseGlyph(props) {
    return (_jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", "aria-hidden": "true", ...props, children: _jsx("path", { d: "M4 4l8 8M12 4l-8 8" }) }));
}
function DefaultToastList() {
    const { toasts } = useToastManager();
    return (_jsx(_Fragment, { children: toasts.map((toast) => (_jsxs(Toast.Root, { toast: toast, children: [_jsxs(Toast.Content, { children: [_jsx(Icon, { size: "lg", children: _jsx(InfoGlyph, {}) }), _jsx(Toast.Description, {})] }), _jsx(Toast.Close, { children: _jsx(Icon, { size: "lg", children: _jsx(CloseGlyph, {}) }) })] }, toast.id))) }));
}
function DefaultTrigger() {
    const { add } = useToastManager();
    return (_jsx(Button, { onClick: () => add({ description: "Toast description", timeout: 0 }), children: "Show toast" }));
}
export function Default() {
    return (_jsxs(Toast.Provider, { children: [_jsx(DefaultTrigger, {}), _jsx(Toast.Portal, { children: _jsx(Toast.Viewport, { children: _jsx(DefaultToastList, {}) }) })] }));
}
function ActionToastList() {
    const { toasts, close } = useToastManager();
    return (_jsx(_Fragment, { children: toasts.map((toast) => (_jsxs(Toast.Root, { toast: toast, children: [_jsxs(Toast.Content, { children: [_jsx(Icon, { size: "lg", children: _jsx(InfoGlyph, {}) }), _jsx(Toast.Description, {})] }), _jsx(Toast.Action, { onClick: () => close(toast.id), children: "Button" })] }, toast.id))) }));
}
function ActionTrigger() {
    const { add } = useToastManager();
    return (_jsx(Button, { onClick: () => add({ description: "Toast description", timeout: 0 }), children: "Show toast with action" }));
}
export function WithAction() {
    return (_jsxs(Toast.Provider, { children: [_jsx(ActionTrigger, {}), _jsx(Toast.Portal, { children: _jsx(Toast.Viewport, { children: _jsx(ActionToastList, {}) }) })] }));
}
