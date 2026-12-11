import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Tabs } from "../Tabs/Tabs.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";
import { TextField } from "../TextField/TextField.js";
import { Drawer } from "./Drawer.js";
export function Standalone() {
    return (_jsxs(Drawer.Root, { defaultOpen: true, children: [_jsx(Drawer.Trigger, { render: _jsx(Button, { children: "Open drawer" }) }), _jsxs(Drawer.Portal, { children: [_jsx(Drawer.Backdrop, {}), _jsxs(Drawer.Popup, { "aria-labelledby": "plan-settings-title", children: [_jsxs(Stack, { direction: "row", justify: "between", align: "center", style: {
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                    padding: "var(--sk-space-6) var(--sk-space-8)",
                                    background: "var(--sk-color-surface)",
                                    borderBottom: "1px solid var(--sk-color-border-subtle)",
                                }, children: [_jsx(Drawer.Title, { id: "plan-settings-title", style: { padding: 0 }, children: "Drawer title" }), _jsx(Drawer.Close, { render: _jsx(Button, { icon: true, label: "Close", variant: "ghost", size: "sm", children: _jsx(Xmark, {}) }) })] }), _jsxs(Tabs.Root, { defaultValue: "tab-1", style: { padding: "var(--sk-space-6) var(--sk-space-8) 0" }, children: [_jsxs(Tabs.List, { children: [_jsx(Tabs.Tab, { value: "tab-1", children: "Tab 1" }), _jsx(Tabs.Tab, { value: "tab-2", children: "Tab 2" })] }), _jsx(Tabs.Panel, { value: "tab-1", children: _jsxs(Stack, { direction: "column", gap: "6", style: { paddingTop: "var(--sk-space-6)" }, children: [_jsx(TextField, { label: "Label", defaultValue: "Text field value" }), _jsx(TextField, { label: "Label", defaultValue: "Text field value" })] }) }), _jsx(Tabs.Panel, { value: "tab-2", children: "Tab panel content" })] })] })] })] }));
}
export function Floating() {
    return (_jsxs(Drawer.Root, { defaultOpen: true, modal: false, children: [_jsx(Drawer.Trigger, { render: _jsx(Button, { children: "Open drawer" }) }), _jsx(Drawer.Portal, { children: _jsxs(Drawer.Popup, { variant: "floating", "aria-labelledby": "insights-title", children: [_jsxs(Stack, { direction: "row", justify: "between", align: "center", style: {
                                position: "sticky",
                                top: 0,
                                zIndex: 1,
                                padding: "var(--sk-space-8) var(--sk-space-8) var(--sk-space-6)",
                                background: "var(--sk-color-surface)",
                                borderBottom: "1px solid var(--sk-color-border-subtle)",
                            }, children: [_jsx(Drawer.Title, { id: "insights-title", style: { padding: 0 }, children: "Drawer title" }), _jsx(Drawer.Close, { render: _jsx(Button, { icon: true, label: "Close", variant: "ghost", size: "sm", children: _jsx(Xmark, {}) }) })] }), _jsxs(Stack, { direction: "column", gap: "6", style: { padding: "var(--sk-space-6) var(--sk-space-8)" }, children: [_jsxs(Stack, { direction: "row", gap: "8", style: {
                                        border: "1px solid var(--sk-color-border-subtle)",
                                        borderRadius: "var(--sk-radius-xl)",
                                        padding: "var(--sk-space-6)",
                                    }, children: [_jsxs(Stack, { direction: "column", gap: "2", children: [_jsx(Text, { variant: "muted", children: "Stat label" }), _jsx(Heading, { size: 3, render: _jsx("p", {}), children: "Stat value" })] }), _jsxs(Stack, { direction: "column", gap: "2", children: [_jsx(Text, { variant: "muted", children: "Stat label" }), _jsx(Heading, { size: 3, render: _jsx("p", {}), children: "Stat value" })] })] }), _jsxs(Stack, { direction: "column", gap: "4", style: {
                                        border: "1px solid var(--sk-color-border-subtle)",
                                        borderRadius: "var(--sk-radius-xl)",
                                        padding: "var(--sk-space-6)",
                                    }, children: [_jsx(Heading, { level: 3, size: 5, children: "Section title" }), _jsx(Text, { variant: "muted", children: "Section description" })] })] })] }) })] }));
}
