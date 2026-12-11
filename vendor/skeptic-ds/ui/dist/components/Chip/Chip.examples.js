import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { NavArrowDown, User } from "iconoir-react";
import { Chip } from "./Chip.js";
export function Default() {
    return _jsx(Chip, { leadingIcon: _jsx(User, {}), children: "Item" });
}
export function Selected() {
    return (_jsx(Chip, { leadingIcon: _jsx(User, {}), selected: true, children: "Item" }));
}
export function Removable() {
    return (_jsx(Chip, { leadingIcon: _jsx(User, {}), onRemove: () => { }, children: "Item" }));
}
export function Dropdown() {
    return (_jsx(Chip, { leadingIcon: _jsx(User, {}), trailingIcon: _jsx(NavArrowDown, {}), children: "Item" }));
}
export function TextOnly() {
    return _jsx(Chip, { children: "Item" });
}
/** A dot in place of the icon, to code anything by colour. */
export function Colors() {
    return (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }, children: [_jsx(Chip, { color: "purple", children: "Item 1" }), _jsx(Chip, { color: "teal", children: "Item 2" }), _jsx(Chip, { color: "pink", children: "Item 3" }), _jsx(Chip, { color: "orange", children: "Item 4" })] }));
}
/** With `onClick` a chip is a button; `selected` is announced as pressed. */
export function Filters() {
    const [selected, setSelected] = React.useState("Item 1");
    return (_jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }, children: ["Item 1", "Item 2", "Item 3"].map((item) => (_jsx(Chip, { selected: item === selected, onClick: () => setSelected(item), children: item }, item))) }));
}
