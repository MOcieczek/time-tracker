import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Text } from "./Text.js";
export function Variants() {
    return (_jsxs(_Fragment, { children: [_jsx(Text, { variant: "body", children: "Body text" }), _jsx(Text, { variant: "muted", children: "Muted text" }), _jsx(Text, { variant: "subtle", children: "Subtle text" }), _jsx(Text, { variant: "danger", children: "Danger text" })] }));
}
export function Sizes() {
    return (_jsxs(_Fragment, { children: [_jsx(Text, { size: "sm", children: "Small" }), _jsx(Text, { size: "md", children: "Medium (default)" }), _jsx(Text, { size: "lg", children: "Large" })] }));
}
export function Weights() {
    return (_jsxs(_Fragment, { children: [_jsx(Text, { weight: "normal", children: "Normal weight" }), _jsx(Text, { weight: "medium", children: "Medium weight" })] }));
}
export function AsParagraph() {
    return _jsx(Text, { render: _jsx("p", {}), children: "Rendered as a paragraph element." });
}
export function Mono() {
    return (_jsxs(Text, { render: _jsx("p", {}), children: ["Text with ", _jsx(Text, { font: "mono", children: "code" }), " in it."] }));
}
