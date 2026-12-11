import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Hashtag } from "iconoir-react";
import { Badge } from "./Badge.js";
export function Default() {
    return _jsx(Badge, { children: "Badge" });
}
export function Secondary() {
    return _jsx(Badge, { variant: "secondary", children: "Badge" });
}
export function Outline() {
    return _jsx(Badge, { variant: "outline", children: "Badge" });
}
export function Destructive() {
    return _jsx(Badge, { variant: "destructive", children: "Badge" });
}
/** Pale tints, to code anything by colour. */
export function Tag() {
    return (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }, children: [_jsx(Badge, { variant: "tag", color: "blue", children: "Tag" }), _jsx(Badge, { variant: "tag", color: "green", children: "Tag" }), _jsx(Badge, { variant: "tag", color: "gray", children: "Tag" })] }));
}
/** A dot in the full colour, with no pill around the label. */
export function Dot() {
    return (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }, children: [_jsx(Badge, { variant: "dot", color: "green", children: "Label" }), _jsx(Badge, { variant: "dot", color: "gray", children: "Label" })] }));
}
/** A name and a value, as written in code. */
export function Code() {
    return (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }, children: [_jsx(Badge, { variant: "code", icon: _jsx(Hashtag, {}), children: "code" }), _jsx(Badge, { variant: "code-outline", children: "code" })] }));
}
