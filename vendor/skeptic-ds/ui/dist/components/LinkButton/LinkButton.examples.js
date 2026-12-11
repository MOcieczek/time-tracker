import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowRight } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Stack } from "../Stack/Stack.js";
import { LinkButton } from "./LinkButton.js";
export function Default() {
    return _jsx(LinkButton, { href: "#link", children: "Link" });
}
export function Variants() {
    return (_jsxs(Stack, { direction: "row", gap: "4", wrap: true, children: [_jsx(LinkButton, { href: "#link", children: "Default" }), _jsx(LinkButton, { href: "#link", variant: "secondary", children: "Secondary" }), _jsx(LinkButton, { href: "#link", variant: "outline", children: "Outline" }), _jsx(LinkButton, { href: "#link", variant: "ghost", children: "Ghost" })] }));
}
export function WithIcon() {
    return (_jsxs(LinkButton, { href: "#link", variant: "outline", children: ["Link", _jsx(Icon, { size: "sm", children: _jsx(ArrowRight, {}) })] }));
}
export function IconOnly() {
    return (_jsx(LinkButton, { href: "#link", icon: true, label: "Link", children: _jsx(Icon, { size: "md", children: _jsx(ArrowRight, {}) }) }));
}
