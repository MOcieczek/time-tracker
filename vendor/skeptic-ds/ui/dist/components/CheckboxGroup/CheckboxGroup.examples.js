import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "./CheckboxGroup.js";
export function Standalone() {
    return (_jsxs(CheckboxGroup, { "aria-label": "Apples", defaultValue: ["fuji"], children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "apple", value: "fuji" }), "Fuji"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "apple", value: "gala" }), "Gala"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Checkbox, { name: "apple", value: "granny-smith" }), "Granny Smith"] })] }));
}
