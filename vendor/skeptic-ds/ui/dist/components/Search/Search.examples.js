import { jsx as _jsx } from "react/jsx-runtime";
import { Search } from "./Search.js";
export function Default() {
    return _jsx(Search, { label: "Search", placeholder: "Search" });
}
export function WithValue() {
    return _jsx(Search, { label: "Search", placeholder: "Search", defaultValue: "Search query" });
}
export function Disabled() {
    return _jsx(Search, { label: "Search", placeholder: "Search", disabled: true });
}
