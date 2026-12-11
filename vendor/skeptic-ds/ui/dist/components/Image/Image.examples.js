import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Image } from "./Image.js";
import { Stack } from "../Stack/Stack.js";
// A self-contained sample image — these examples must render standalone, with
// no dependency on an app's own /public assets.
const SAMPLE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23a1a1aa'/%3E%3Ccircle cx='320' cy='200' r='90' fill='%23e9e9ec'/%3E%3C/svg%3E";
/** No src yet — the empty state. */
export function Default() {
    return (_jsx(Stack, { style: { width: 280, height: 160 }, children: _jsx(Image, {}) }));
}
/** With a src it shows the image, filling the same box. */
export function WithImage() {
    return (_jsx(Stack, { style: { width: 280, height: 160 }, children: _jsx(Image, { src: SAMPLE, alt: "Image" }) }));
}
/** A src that fails to load falls back to the empty state on its own. */
export function BrokenImage() {
    return (_jsx(Stack, { style: { width: 280, height: 160 }, children: _jsx(Image, { src: "/does-not-exist.png", alt: "Image" }) }));
}
export function Fit() {
    return (_jsxs(Stack, { direction: "row", gap: "6", wrap: true, children: [_jsx(Stack, { style: { width: 160, height: 160 }, children: _jsx(Image, { src: SAMPLE, alt: "Image", fit: "cover" }) }), _jsx(Stack, { style: { width: 160, height: 160 }, children: _jsx(Image, { src: SAMPLE, alt: "Image", fit: "contain" }) })] }));
}
/** The empty-state icon scales continuously with the box — no fixed steps. */
export function Sizes() {
    return (_jsxs(Stack, { direction: "row", gap: "6", align: "end", wrap: true, children: [_jsx(Stack, { style: { width: 96, height: 96 }, children: _jsx(Image, {}) }), _jsx(Stack, { style: { width: 160, height: 160 }, children: _jsx(Image, {}) }), _jsx(Stack, { style: { width: 280, height: 220 }, children: _jsx(Image, {}) })] }));
}
export function Radii() {
    return (_jsxs(Stack, { direction: "row", gap: "6", wrap: true, children: [_jsx(Stack, { style: { width: 160, height: 120 }, children: _jsx(Image, { radius: "none" }) }), _jsx(Stack, { style: { width: 160, height: 120 }, children: _jsx(Image, { src: SAMPLE, alt: "Image", radius: "xl" }) }), _jsx(Stack, { style: { width: 160, height: 120 }, children: _jsx(Image, { src: SAMPLE, alt: "Image", radius: "full" }) })] }));
}
