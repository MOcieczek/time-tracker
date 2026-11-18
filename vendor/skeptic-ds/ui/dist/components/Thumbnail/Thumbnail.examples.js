import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Building } from "iconoir-react";
import { Thumbnail } from "./Thumbnail.js";
// A tiny inline data URI so the image loads deterministically with no network access.
const LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZDQzAwIi8+PC9zdmc+";
export function Sizes() {
    return (_jsxs("div", { style: { display: "inline-flex", alignItems: "center", gap: 16 }, children: [_jsxs(Thumbnail.Root, { size: "sm", "aria-label": "OpenPurpose", children: [_jsx(Thumbnail.Image, { src: LOGO, alt: "OpenPurpose" }), _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) })] }), _jsxs(Thumbnail.Root, { size: "md", "aria-label": "OpenPurpose", children: [_jsx(Thumbnail.Image, { src: LOGO, alt: "OpenPurpose" }), _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) })] }), _jsxs(Thumbnail.Root, { size: "lg", "aria-label": "OpenPurpose", children: [_jsx(Thumbnail.Image, { src: LOGO, alt: "OpenPurpose" }), _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) })] }), _jsxs(Thumbnail.Root, { size: "xl", "aria-label": "OpenPurpose", children: [_jsx(Thumbnail.Image, { src: LOGO, alt: "OpenPurpose" }), _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) })] })] }));
}
export function CircleShape() {
    return (_jsxs(Thumbnail.Root, { shape: "circle", "aria-label": "Jordan Lee", children: [_jsx(Thumbnail.Image, { src: LOGO, alt: "Jordan Lee" }), _jsx(Thumbnail.Fallback, { children: "JL" })] }));
}
export function FallbackIcon() {
    return (_jsx(Thumbnail.Root, { "aria-label": "OpenPurpose", children: _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) }) }));
}
export function FallbackInitials() {
    return (_jsx(Thumbnail.Root, { shape: "circle", "aria-label": "Jordan Lee", children: _jsx(Thumbnail.Fallback, { children: "JL" }) }));
}
