import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Progress } from "./Progress.js";
export function Circular() {
    return (_jsx("div", { style: { display: "flex", gap: 16, alignItems: "center" }, children: _jsx(Progress.Root, { variant: "circular", value: 48, "aria-label": "Progress" }) }));
}
export function CircularSizes() {
    return (_jsxs("div", { style: { display: "flex", gap: 16, alignItems: "center" }, children: [_jsx(Progress.Root, { variant: "circular", size: "sm", value: 75, "aria-label": "Progress" }), _jsx(Progress.Root, { variant: "circular", size: "md", value: 75, "aria-label": "Progress" }), _jsx(Progress.Root, { variant: "circular", size: "lg", value: 75, "aria-label": "Progress" }), _jsx(Progress.Root, { variant: "circular", size: "xl", value: 75, "aria-label": "Progress" })] }));
}
export function CircularIndeterminate() {
    return _jsx(Progress.Root, { variant: "circular", value: null, "aria-label": "Loading" });
}
export function Linear() {
    return (_jsx(Progress.Root, { value: 64, "aria-label": "Progress", style: { width: 240 }, children: _jsx(Progress.Track, { children: _jsx(Progress.Indicator, {}) }) }));
}
export function LinearWithLabel() {
    return (_jsxs(Progress.Root, { value: 64, style: { width: 240 }, children: [_jsx(Progress.Label, { children: "Progress label" }), _jsx(Progress.Track, { children: _jsx(Progress.Indicator, {}) })] }));
}
export function LinearIndeterminate() {
    return (_jsx(Progress.Root, { value: null, "aria-label": "Loading", style: { width: 240 }, children: _jsx(Progress.Track, { children: _jsx(Progress.Indicator, {}) }) }));
}
