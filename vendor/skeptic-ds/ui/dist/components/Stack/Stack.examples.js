import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Stack } from "./Stack.js";
function Box({ label }) {
    return _jsx("div", { style: { padding: 8, border: "1px solid currentColor" }, children: label });
}
export function Column() {
    return (_jsxs(Stack, { direction: "column", gap: "4", children: [_jsx(Box, { label: "One" }), _jsx(Box, { label: "Two" }), _jsx(Box, { label: "Three" })] }));
}
export function Row() {
    return (_jsxs(Stack, { direction: "row", gap: "2", align: "center", children: [_jsx(Box, { label: "One" }), _jsx(Box, { label: "Two" }), _jsx(Box, { label: "Three" })] }));
}
export function JustifiedAndWrapped() {
    return (_jsxs(Stack, { direction: "row", gap: "4", justify: "between", wrap: true, children: [_jsx(Box, { label: "One" }), _jsx(Box, { label: "Two" }), _jsx(Box, { label: "Three" })] }));
}
