import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.js";
import { Skeleton } from "./Skeleton.js";
/** A list row that is loading, with the state announced once for the region. */
export function Default() {
    return (_jsxs(Stack, { direction: "row", gap: "6", align: "center", "aria-busy": "true", style: { maxWidth: 360 }, children: [_jsx(VisuallyHidden, { role: "status", children: "Loading" }), _jsx(Skeleton, { shape: "box", style: { width: 40, height: 40, flexShrink: 0 } }), _jsxs(Stack, { gap: "0", style: { flex: 1 }, children: [_jsx(Text, { size: "lg", render: _jsx("div", {}), children: _jsx(Skeleton, { style: { width: "60%" } }) }), _jsx(Text, { render: _jsx("div", {}), children: _jsx(Skeleton, { style: { width: "40%" } }) })] })] }));
}
export function Shapes() {
    return (_jsxs(Stack, { gap: "6", style: { maxWidth: 240 }, children: [_jsx(Skeleton, {}), _jsx(Skeleton, { shape: "box", style: { height: 80 } }), _jsx(Skeleton, { shape: "circle", style: { width: 40, height: 40 } })] }));
}
