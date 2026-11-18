import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { RadioGroup } from "../RadioGroup/RadioGroup.js";
import { Radio } from "./Radio.js";
export function Standalone() {
    return (_jsxs(RadioGroup, { "aria-label": "Best apple", defaultValue: "fuji", children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "fuji" }), "Fuji"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "gala" }), "Gala"] })] }));
}
export function Disabled() {
    return (_jsx(RadioGroup, { "aria-label": "Best apple", children: _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "fuji", disabled: true }), "Fuji"] }) }));
}
