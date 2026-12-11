import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Canvas } from "./Canvas.js";
import { Stack } from "../Stack/Stack.js";
import { TopBar } from "../TopBar/TopBar.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Search } from "../Search/Search.js";
/** A fixed-height page-shell wrapper (its own bg-subtle background) so the
 * canvas's inset/rounding reads against something — not part of Canvas
 * itself, same as every other example's standalone sizing wrapper. */
function PageShell({ children }) {
    return (_jsx(Stack, { gap: "0", style: { width: "100%", height: 420, background: "var(--sk-color-bg-subtle)", boxSizing: "border-box" }, children: children }));
}
/** attach="bottom" (the default) — flush top and bottom; only the top
 * corners are rounded. */
export function Default() {
    return (_jsx(PageShell, { children: _jsx(Canvas, {}) }));
}
export function AlignStart() {
    return (_jsx(PageShell, { children: _jsx(Canvas, { align: "start" }) }));
}
/** attach="none" — inset on every edge, floating in the middle of the page,
 * all four corners rounded. */
export function Floating() {
    return (_jsx(PageShell, { children: _jsx(Canvas, { attach: "none" }) }));
}
/** A wider column, for tables and grids. */
export function Wide() {
    return (_jsx(PageShell, { children: _jsx(Canvas, { width: "wide" }) }));
}
/** The full page shell — TopBar above, Canvas below — matching
 * COMPOSITION.md §1's "fixed header + content canvas filling the rest". */
export function WithTopBar() {
    return (_jsxs(PageShell, { children: [_jsxs(TopBar.Root, { children: [_jsx(TopBar.Leading, { children: _jsx(Thumbnail.Root, { "aria-label": "Logo" }) }), _jsx(TopBar.Center, { children: _jsx(Search, { label: "Search", placeholder: "Search" }) }), _jsx(TopBar.Trailing, { children: _jsx(Avatar.Root, { size: "md", "aria-label": "Person name", children: _jsx(Avatar.Fallback, { children: "AB" }) }) })] }), _jsx(Canvas, {})] }));
}
