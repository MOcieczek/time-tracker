import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Building } from "iconoir-react";
import { Thumbnail } from "./Thumbnail.js";
/** Empty, it shows the Skeptic DS logo. */
export function Default() {
    return _jsx(Thumbnail.Root, { "aria-label": "Logo" });
}
export function Sizes() {
    return (_jsxs("div", { style: { display: "inline-flex", alignItems: "center", gap: 16 }, children: [_jsx(Thumbnail.Root, { size: "sm", "aria-label": "Logo" }), _jsx(Thumbnail.Root, { size: "md", "aria-label": "Logo" }), _jsx(Thumbnail.Root, { size: "lg", "aria-label": "Logo" }), _jsx(Thumbnail.Root, { size: "xl", "aria-label": "Logo" })] }));
}
export function FallbackIcon() {
    return (_jsx(Thumbnail.Root, { "aria-label": "Logo", children: _jsx(Thumbnail.Fallback, { children: _jsx(Building, {}) }) }));
}
export function FallbackInitials() {
    return (_jsx(Thumbnail.Root, { "aria-label": "Thumbnail", children: _jsx(Thumbnail.Fallback, { children: "AB" }) }));
}
export function Colors() {
    const entities = [
        { name: "Thumbnail A", initials: "A", color: "purple" },
        { name: "Thumbnail B", initials: "B", color: "teal" },
        { name: "Thumbnail C", initials: "C", color: "orange" },
        { name: "Thumbnail D", initials: "D", color: "pink" },
    ];
    return (_jsx("div", { style: { display: "inline-flex", alignItems: "center", gap: 16 }, children: entities.map(({ name, initials, color }) => (_jsx(Thumbnail.Root, { color: color, "aria-label": name, children: _jsx(Thumbnail.Fallback, { children: initials }) }, name))) }));
}
