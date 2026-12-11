import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tabs } from "./Tabs.js";
export function Default() {
    return (_jsx(Tabs.Root, { defaultValue: "tab-1", children: _jsxs(Tabs.List, { children: [_jsx(Tabs.Tab, { value: "tab-1", children: "Tab 1" }), _jsx(Tabs.Tab, { value: "tab-2", children: "Tab 2" }), _jsx(Tabs.Tab, { value: "tab-3", children: "Tab 3" })] }) }));
}
export function WithDisabledTab() {
    return (_jsx(Tabs.Root, { defaultValue: "tab-1", children: _jsxs(Tabs.List, { children: [_jsx(Tabs.Tab, { value: "tab-1", children: "Tab 1" }), _jsx(Tabs.Tab, { value: "tab-2", disabled: true, children: "Tab 2" }), _jsx(Tabs.Tab, { value: "tab-3", children: "Tab 3" })] }) }));
}
