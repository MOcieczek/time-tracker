import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Field } from "../Field/Field.js";
import { Combobox } from "./Combobox.js";
const options = [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
    { label: "Option 3", value: "option-3" },
    { label: "Option 4", value: "option-4" },
];
const groups = [
    { label: "Group 1", items: options.slice(0, 2) },
    { label: "Group 2", items: options.slice(2) },
];
export function Standalone() {
    return (_jsxs(Field.Root, { name: "option", style: { maxWidth: 320 }, children: [_jsx(Field.Label, { children: "Label" }), _jsxs(Combobox.Root, { items: options, children: [_jsx(Combobox.Input, { placeholder: "Placeholder" }), _jsx(Combobox.Portal, { children: _jsx(Combobox.Positioner, { sideOffset: 4, children: _jsxs(Combobox.Popup, { children: [_jsx(Combobox.Empty, { children: "No options found" }), _jsx(Combobox.List, { children: (option) => (_jsx(Combobox.Item, { value: option, children: option.label }, option.value)) })] }) }) })] })] }));
}
export function Grouped() {
    return (_jsxs(Field.Root, { name: "option", style: { maxWidth: 320 }, children: [_jsx(Field.Label, { children: "Label" }), _jsxs(Combobox.Root, { items: groups, defaultValue: options[1], children: [_jsx(Combobox.Input, { placeholder: "Placeholder" }), _jsx(Combobox.Portal, { children: _jsx(Combobox.Positioner, { sideOffset: 4, children: _jsxs(Combobox.Popup, { children: [_jsx(Combobox.Empty, { children: "No options found" }), _jsx(Combobox.List, { children: (group) => (_jsxs(Combobox.Group, { items: group.items, children: [_jsx(Combobox.GroupLabel, { children: group.label }), _jsx(Combobox.Collection, { children: (option) => (_jsx(Combobox.Item, { value: option, children: option.label }, option.value)) })] }, group.label)) })] }) }) })] })] }));
}
export function Disabled() {
    return (_jsx(Combobox.Root, { items: options, defaultValue: options[0], disabled: true, children: _jsx(Combobox.Input, { "aria-label": "Label", style: { maxWidth: 320 } }) }));
}
