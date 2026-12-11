import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio } from "../Radio/Radio.js";
import { RadioGroup } from "./RadioGroup.js";
export function Standalone() {
    return (_jsxs(RadioGroup, { "aria-label": "Group label", defaultValue: "option-1", children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-1" }), "Option 1"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-2" }), "Option 2"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "option-3" }), "Option 3"] })] }));
}
