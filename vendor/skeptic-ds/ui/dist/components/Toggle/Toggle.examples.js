import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toggle } from "./Toggle.js";
import { ToggleGroup } from "../ToggleGroup/ToggleGroup.js";
/** Toggle is always used inside a ToggleGroup — never alone. */
export function Default() {
    return (_jsxs(ToggleGroup, { "aria-label": "Example", defaultValue: ["item-1"], children: [_jsx(Toggle, { value: "item-1", children: "Item 1" }), _jsx(Toggle, { value: "item-2", children: "Item 2" })] }));
}
export function Disabled() {
    return (_jsxs(ToggleGroup, { "aria-label": "Example", defaultValue: ["item-1"], children: [_jsx(Toggle, { value: "item-1", children: "Item 1" }), _jsx(Toggle, { value: "item-2", disabled: true, children: "Item 2" })] }));
}
