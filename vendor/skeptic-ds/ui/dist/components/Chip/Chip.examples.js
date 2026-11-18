import { jsx as _jsx } from "react/jsx-runtime";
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
