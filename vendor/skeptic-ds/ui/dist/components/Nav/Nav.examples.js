import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Folder, HomeSimpleDoor, Settings, User } from "iconoir-react";
import { Badge } from "../Badge/Badge.js";
import { Nav } from "./Nav.js";
/** Text-only items, the first one selected. */
export function Default() {
    return (_jsxs(Nav.Root, { "aria-label": "Main", style: { width: 240 }, children: [_jsx(Nav.Item, { href: "#", active: true, children: "Page 1" }), _jsx(Nav.Item, { href: "#", children: "Page 2" }), _jsx(Nav.Item, { href: "#", children: "Page 3" })] }));
}
/** Each item with a leading icon. */
export function WithIcons() {
    return (_jsxs(Nav.Root, { "aria-label": "Main", style: { width: 240 }, children: [_jsx(Nav.Item, { href: "#", icon: _jsx(HomeSimpleDoor, {}), active: true, children: "Page 1" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), children: "Page 2" }), _jsx(Nav.Item, { href: "#", icon: _jsx(User, {}), children: "Page 3" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Settings, {}), children: "Page 4" })] }));
}
/** A label longer than the panel truncates instead of wrapping. */
export function LongLabel() {
    return (_jsxs(Nav.Root, { "aria-label": "Main", style: { width: 160 }, children: [_jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), active: true, children: "Page 1 with a much longer label" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), children: "Page 2" })] }));
}
/** Items with right-edge content: helper text or a Badge. */
export function WithTrailing() {
    return (_jsxs(Nav.Root, { "aria-label": "Main", style: { width: 240 }, children: [_jsx(Nav.Item, { href: "#", icon: _jsx(HomeSimpleDoor, {}), active: true, trailing: "12", children: "Page 1" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), trailing: "Text", children: "Page 2" }), _jsx(Nav.Item, { href: "#", icon: _jsx(User, {}), trailing: _jsx(Badge, { children: "Badge" }), children: "Page 3" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Settings, {}), children: "Page 4" })] }));
}
