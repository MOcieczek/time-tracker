import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tabs } from "./Tabs.js";
export function Default() {
    return (_jsxs(Tabs.Root, { defaultValue: "overview", children: [_jsxs(Tabs.List, { children: [_jsx(Tabs.Tab, { value: "overview", children: "Overview" }), _jsx(Tabs.Tab, { value: "projects", children: "Projects" }), _jsx(Tabs.Tab, { value: "account", children: "Account" })] }), _jsx(Tabs.Panel, { value: "overview", children: "Workspace stats and activity." }), _jsx(Tabs.Panel, { value: "projects", children: "Milestones and deadlines." }), _jsx(Tabs.Panel, { value: "account", children: "Profile and preferences." })] }));
}
export function WithDisabledTab() {
    return (_jsxs(Tabs.Root, { defaultValue: "overview", children: [_jsxs(Tabs.List, { children: [_jsx(Tabs.Tab, { value: "overview", children: "Overview" }), _jsx(Tabs.Tab, { value: "projects", disabled: true, children: "Projects" }), _jsx(Tabs.Tab, { value: "account", children: "Account" })] }), _jsx(Tabs.Panel, { value: "overview", children: "Workspace stats and activity." }), _jsx(Tabs.Panel, { value: "projects", children: "Milestones and deadlines." }), _jsx(Tabs.Panel, { value: "account", children: "Profile and preferences." })] }));
}
