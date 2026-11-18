import { jsx as _jsx } from "react/jsx-runtime";
import { Search } from "./Search.js";
export function Default() {
    return _jsx(Search, { label: "Search", placeholder: "Search plan, customers, templates" });
}
export function WithValue() {
    return (_jsx(Search, { label: "Search", placeholder: "Search plan, customers, templates", defaultValue: "Passport" }));
}
export function Disabled() {
    return _jsx(Search, { label: "Search", placeholder: "Search plan, customers, templates", disabled: true });
}
