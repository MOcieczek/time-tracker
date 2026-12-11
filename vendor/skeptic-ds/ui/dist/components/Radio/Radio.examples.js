import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { RadioGroup } from "../RadioGroup/RadioGroup.js";
import { Radio } from "./Radio.js";
export function Standalone() {
    return (_jsxs(RadioGroup, { "aria-label": "Group label", defaultValue: "option-1", children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-1" }), "Option 1"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-2" }), "Option 2"] })] }));
}
export function Disabled() {
    return (_jsx(RadioGroup, { "aria-label": "Group label", children: _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-1", disabled: true }), "Option 1"] }) }));
}
