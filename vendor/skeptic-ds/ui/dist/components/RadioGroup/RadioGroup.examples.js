import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio } from "../Radio/Radio.js";
import { RadioGroup } from "./RadioGroup.js";
export function Standalone() {
    return (_jsxs(RadioGroup, { "aria-label": "Best apple", defaultValue: "fuji", children: [_jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "fuji" }), "Fuji"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "gala" }), "Gala"] }), _jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [_jsx(Radio, { value: "granny-smith" }), "Granny Smith"] })] }));
}
