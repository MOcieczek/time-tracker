import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
import { Popover } from "./Popover.js";
const people = [
    { name: "Eugene Olefir", email: "eugene@openpurpose.com" },
    { name: "Farzad Ban", email: "farzad@openpurpose.com" },
];
export function Standalone() {
    return (_jsxs(Popover.Root, { defaultOpen: true, children: [_jsx(Popover.Trigger, { render: _jsx(Button, { variant: "outline", children: "Assign" }) }), _jsx(Popover.Portal, { children: _jsx(Popover.Positioner, { sideOffset: 4, children: _jsx(Popover.Popup, { "aria-label": "Assign to", children: _jsx(Stack, { direction: "column", gap: "0", children: people.map((person) => (_jsxs(Stack, { direction: "row", gap: "3", align: "center", style: { padding: "var(--sk-space-4) var(--sk-space-5)" }, children: [_jsx(Text, { size: "sm", weight: "medium", children: person.name }), _jsx(Text, { size: "sm", variant: "muted", children: person.email })] }, person.email))) }) }) }) })] }));
}
