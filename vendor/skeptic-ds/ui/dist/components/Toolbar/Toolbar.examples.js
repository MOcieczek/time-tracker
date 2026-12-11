import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CursorPointer, EditPencil, Square, Text as TextIcon, Xmark } from "iconoir-react";
import { Toolbar } from "./Toolbar.js";
import { Separator } from "../Separator/Separator.js";
export function Default() {
    return (_jsxs(Toolbar, { "aria-label": "Toolbar", children: [_jsx(Toolbar.Button, { icon: true, label: "Item 1", children: _jsx(CursorPointer, {}) }), _jsx(Toolbar.Button, { icon: true, label: "Item 2", children: _jsx(EditPencil, {}) }), _jsx(Toolbar.Button, { icon: true, label: "Item 3", children: _jsx(Square, {}) }), _jsx(Toolbar.Button, { icon: true, label: "Item 4", children: _jsx(TextIcon, {}) }), _jsx(Separator, { orientation: "vertical" }), _jsx(Toolbar.Button, { icon: true, label: "Close", children: _jsx(Xmark, {}) })] }));
}
// A toolbar floating over a canvas, positioned by the consumer — Toolbar
// itself has no position of its own, same as Panel.
export function OverCanvas() {
    return (_jsx("div", { style: {
            position: "relative",
            maxWidth: 480,
            height: 240,
            background: "var(--sk-color-bg-subtle)",
            borderRadius: "var(--sk-radius-xl)",
        }, children: _jsxs(Toolbar, { "aria-label": "Toolbar", style: {
                position: "absolute",
                bottom: "var(--sk-space-4)",
                left: "50%",
                transform: "translateX(-50%)",
            }, children: [_jsx(Toolbar.Button, { icon: true, label: "Item 1", children: _jsx(CursorPointer, {}) }), _jsx(Toolbar.Button, { icon: true, label: "Item 2", children: _jsx(EditPencil, {}) }), _jsx(Separator, { orientation: "vertical" }), _jsx(Toolbar.Button, { icon: true, label: "Close", children: _jsx(Xmark, {}) })] }) }));
}
