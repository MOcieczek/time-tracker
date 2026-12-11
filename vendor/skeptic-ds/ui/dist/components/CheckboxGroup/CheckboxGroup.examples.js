import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "./CheckboxGroup.js";
export function Standalone() {
    return (_jsxs(CheckboxGroup, { "aria-label": "Group label", defaultValue: ["option-1"], children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "options", value: "option-1" }), "Option 1"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "options", value: "option-2" }), "Option 2"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "options", value: "option-3" }), "Option 3"] })] }));
}
